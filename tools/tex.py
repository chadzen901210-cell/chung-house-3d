# Procedural PBR-ish textures (albedo + normal) for the house viewer.
import numpy as np, sys, os
from PIL import Image, ImageFilter
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)

def fbm(n, octaves=6, base=4, seed=0):
    r = np.random.default_rng(seed); out = np.zeros((n, n))
    amp = 1.0; tot = 0
    for o in range(octaves):
        f = base * 2**o
        g = r.random((f+1, f+1)); g[-1, :] = g[0, :]; g[:, -1] = g[:, 0]
        im = Image.fromarray((g*255).astype(np.uint8)).resize((n+n//f, n+n//f), Image.BICUBIC)
        a = np.asarray(im, float)[:n, :n] / 255
        out += a*amp; tot += amp; amp *= 0.5
    return out / tot

def normal_from_height(h, strength=2.0):
    gx = np.roll(h, -1, 1) - np.roll(h, 1, 1); gy = np.roll(h, -1, 0) - np.roll(h, 1, 0)
    nx, ny, nz = -gx*strength, -gy*strength, np.ones_like(h)
    l = np.sqrt(nx*nx+ny*ny+nz*nz)
    n = np.stack([nx/l, ny/l, nz/l], -1)
    return Image.fromarray(((n*0.5+0.5)*255).astype(np.uint8))

def save(name, rgb, h=None, strength=2.0, q=88):
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(f'{OUT}/{name}.jpg', quality=q)
    if h is not None: normal_from_height(h, strength).save(f'{OUT}/{name}_n.jpg', quality=q)

N = 512
# plaster: warm white stucco, 2 m per tile
h = fbm(N, 7, 8, 1)*0.7 + fbm(N, 4, 32, 2)*0.3
c = 236 + (h-0.5)*18
save('plaster', np.stack([c+2, c, c-4], -1), h, 1.2)
# wood planks: vertical boards 12 cm wide, 1 m per tile
x = np.arange(N); y = np.arange(N)[:, None]
board = (x // (N//8)); bs = rng.random(16)
grain = np.sin((x[None, :] % (N//8)) * 0.9 + fbm(N, 5, 4, 3)*25 + y*0.002) * 0.5 + 0.5
streak = fbm(N, 6, 4, 4)
tone = bs[board][None, :] * 0.25 + 0.75
base = np.stack([196*tone, 140*tone, 88*tone], -1)
rgb = base * (0.82 + 0.18*grain[..., None]) * (0.9 + 0.2*streak[..., None])
gap = ((x % (N//8)) < 3)[None, :].repeat(N, 0)
rgb[gap] *= 0.35
hh = grain*0.15 + streak*0.1; hh[gap] -= 0.6
save('wood', rgb, hh, 3.0)
# stone cladding: stacked ledgestone, 1 m per tile
rgb = np.zeros((N, N, 3)); hh = np.zeros((N, N)); yy = 0
while yy < N:
    rh = int(rng.integers(26, 48)); xx = -int(rng.integers(0, 80))
    while xx < N:
        w = int(rng.integers(60, 150)); col = rng.integers(70, 125)
        x0, x1 = max(xx+2, 0), min(xx+w-2, N); y0, y1 = yy+2, min(yy+rh-2, N)
        if x1 > x0 and y1 > y0:
            rgb[y0:y1, x0:x1] = [col*1.05, col*0.97, col*0.88]; hh[y0:y1, x0:x1] = 0.6 + rng.random()*0.3
        xx += w
    yy += rh
n = fbm(N, 6, 8, 5); rgb *= (0.8 + 0.4*n[..., None]); hh += n*0.3
save('stone', rgb, hh, 4.0)
# paving: 60 cm grey tiles, 1.2 m per tile
t = N//2; rgb = np.zeros((N, N, 3)); hh = np.ones((N, N))
for i in range(2):
    for j in range(2):
        v = rng.integers(160, 190); rgb[i*t:(i+1)*t, j*t:(j+1)*t] = [v, v-3, v-8]
n = fbm(N, 6, 8, 6); rgb *= (0.88 + 0.24*n[..., None])
g = (x % t < 3) | (y % t < 3); rgb[np.broadcast_to(g, (N, N))] *= 0.55; hh[np.broadcast_to(g, (N, N))] = 0
save('paving', rgb, hh + n*0.2, 3.0)
# grass, 2 m per tile
n1 = fbm(N, 7, 8, 8); n2 = fbm(N, 3, 64, 9)
rgb = np.stack([70 + 40*n1 + 20*n2, 105 + 50*n1 + 25*n2, 45 + 20*n1], -1)
save('grass', rgb, n2, 2.0)
# leaves: alpha cluster texture for tree cards
S = 256; im = np.zeros((S, S, 4), np.uint8)
from PIL import ImageDraw
L = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
for k in range(260):
    cx, cy = rng.normal(S/2, S/5, 2)
    if (cx-S/2)**2 + (cy-S/2)**2 > (S*0.46)**2: continue
    r = rng.uniform(5, 11); a = rng.uniform(0, np.pi)
    g = int(rng.uniform(80, 150)); col = (int(g*0.55), g, int(g*0.35), 255)
    pts = [(cx + np.cos(a)*r*1.8, cy + np.sin(a)*r*1.8), (cx + np.cos(a+1.57)*r*0.7, cy + np.sin(a+1.57)*r*0.7),
           (cx - np.cos(a)*r*1.8, cy - np.sin(a)*r*1.8), (cx - np.cos(a+1.57)*r*0.7, cy - np.sin(a+1.57)*r*0.7)]
    d.polygon(pts, fill=col)
L.save(f'{OUT}/leaves.png')
print('ok')
