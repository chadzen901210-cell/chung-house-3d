# Generates 鍾宅 massing model from hand-read plan coordinates.
# Plan coords: "crop px" of 250dpi render; 1px = 1.025 cm. px x: south->north, px z: west->east.
import json, struct, math, sys, os
OUT = sys.argv[1]
K = 1.025
def X(px): return (px - 200) * K / 100.0
def Z(py): return (py - 88) * K / 100.0
FL = {1: 0.30, 2: 4.20, 3: 7.80, 4: 11.40, 5: 14.70}
SLAB = 0.20
T = 0.20 / K * 100   # wall thickness in px
boxes = []   # [floor, mat, x0,y0,z0,x1,y1,z1]
doors = []   # operable doors for the viewer
def box(fl, mat, px0, px1, pz0, pz1, y0, y1):
    a, b = sorted((X(px0), X(px1))); c, d = sorted((Z(pz0), Z(pz1)))
    if b - a < 1e-3 or d - c < 1e-3 or y1 - y0 < 1e-3: return
    boxes.append([fl, mat, round(a,3), round(y0,3), round(c,3), round(b,3), round(y1,3), round(d,3)])

def rects_minus(rects, holes):
    out = rects
    for hx0, hx1, hz0, hz1 in holes:
        nxt = []
        for x0, x1, z0, z1 in out:
            if hx1 <= x0 or hx0 >= x1 or hz1 <= z0 or hz0 >= z1: nxt.append((x0,x1,z0,z1)); continue
            ix0, ix1, iz0, iz1 = max(x0,hx0), min(x1,hx1), max(z0,hz0), min(z1,hz1)
            if z0 < iz0: nxt.append((x0,x1,z0,iz0))
            if iz1 < z1: nxt.append((x0,x1,iz1,z1))
            if x0 < ix0: nxt.append((x0,ix0,iz0,iz1))
            if ix1 < x1: nxt.append((ix1,x1,iz0,iz1))
        out = nxt
    return out

# ---------- outlines ----------
P1 = [(200,88),(1665,88),(1665,960),(1137,960),(1137,1058),(487,1058),(487,860),(200,860)]
P2 = [(55,88),(1665,88),(1665,960),(1235,960),(1235,850),(1137,850),(1137,1058),(487,1058),(487,860),(200,860),(200,470),(55,470)]
P3 = [(55,88),(1410,88),(1410,470),(1137,470),(1137,1058),(487,1058),(487,860),(200,860),(200,470),(55,470)]
R1 = [(200,1665,88,860),(487,1665,860,960),(487,1137,960,1058)]
R2 = [(55,1665,88,470),(200,1665,470,850),(487,1137,850,1058),(200,487,850,860),(1235,1665,850,960)]
R3 = [(55,1410,88,470),(200,1137,470,860),(487,1137,860,1058)]
ATRIUM = (795,985,575,820)
STAIRHOLE = [(690,1085,108,228),(985,1085,228,355),(690,790,228,310)]

# openings: (const, a, b, sill, head)  matched to edge lying on line const
OPEN = {
 1: [(88,830,945,0.9,3.0),(88,1285,1355,0,2.4),(88,1540,1610,0,2.4),
     (1665,120,265,0,2.6),(1665,300,930,0.6,3.0),
     (960,1540,1610,0,2.4),(1058,520,570,0.6,2.6),(487,965,1040,0,2.2),(860,260,330,0.6,2.8),
     (200,285,440,0,2.8),(200,480,835,0,2.8)],
 2: [(88,830,945,0.9,3.0),(88,270,320,0.9,2.5),(88,1430,1480,0.9,2.5),(88,1560,1610,0.9,2.5),
     (1665,130,440,0,2.6),(1665,500,930,0.9,2.7),
     (55,110,440,0.5,2.8),(200,480,550,0.9,2.5),(860,255,330,0.9,2.5),(860,390,465,0.9,2.5),
     (487,965,1040,0.9,2.5),(1058,800,870,0.6,2.6),(850,1140,1230,0.9,2.5),(960,1540,1610,0.9,2.5)],
 3: [(88,830,945,0.9,3.0),(88,270,320,0.9,2.5),(88,1200,1300,0.9,2.5),
     (1410,130,440,0,2.6),(1137,475,710,0,2.6),
     (55,110,440,0.5,2.8),(200,480,550,0.9,2.5),(860,255,330,0.9,2.5),(860,390,465,0.9,2.5),
     (487,965,1040,0.9,2.5),(1058,800,870,0.6,2.6)],
}
def stone_rule(fl, p, q):
    (x0,z0),(x1,z1) = p, q
    if x0 == x1 and x0 <= 200 and max(z0,z1) <= 470 and fl >= 2: return 'wood'
    return 'wall'

def walls(fl, poly, y0, y1):
    n = len(poly)
    for i in range(n):
        p, q = poly[i], poly[(i+1)%n]
        dx, dz = q[0]-p[0], q[1]-p[1]
        L = abs(dx) + abs(dz); ux, uz = dx/L, dz/L
        nx, nz = -uz, ux   # inward normal
        horiz = dz == 0
        const = p[1] if horiz else p[0]
        lo, hi = (min(p[0],q[0]), max(p[0],q[0])) if horiz else (min(p[1],q[1]), max(p[1],q[1]))
        ops = sorted([o for o in OPEN.get(fl, []) if abs(o[0]-const) < 3 and o[1] >= lo-2 and o[2] <= hi+2], key=lambda o: o[1])
        mat = stone_rule(fl, p, q)
        def seg(a, b, ya, yb, m=mat):
            if horiz: box(fl, m, a, b, const, const + nz*T, ya, yb)
            else:     box(fl, m, const, const + nx*T, a, b, ya, yb)
        cur = lo
        for c, a, b, sill, head in ops:
            seg(cur, a, y0, y1)
            if sill > 0: seg(a, b, y0, y0+sill)
            seg(a, b, y0+head, y1)
            # glass pane in middle of wall
            mid = const + (nz if horiz else nx) * T/2
            if sill == 0:   # door opening: emit an operable door instead of a fixed pane
                mid = const + (nz if horiz else nx) * T/2
                wdt = (b-a)*K/100
                kind = 'slide' if wdt > 1.55 else 'swing'
                add_door(fl, 'z' if horiz else 'x', mid, a, b, y0, head, kind, 'a', (nz if horiz else nx), 'glass' if kind == 'slide' else 'wood')
                cur = b; continue
            gm = 'glass' if sill > 0 else 'doorglass'
            if horiz: box(fl, gm, a, b, mid-1, mid+1, y0+sill, y0+head)
            else:     box(fl, gm, mid-1, mid+1, a, b, y0+sill, y0+head)
            # frame
            fr = 4
            if horiz:
                box(fl,'frame',a,a+fr,mid-3,mid+3,y0+sill,y0+head); box(fl,'frame',b-fr,b,mid-3,mid+3,y0+sill,y0+head)
            else:
                box(fl,'frame',mid-3,mid+3,a,a+fr,y0+sill,y0+head); box(fl,'frame',mid-3,mid+3,b-fr,b,y0+sill,y0+head)
            # mullions
            wm = (b-a)*K/100; nm = max(1, round(wm/1.0))
            for j in range(1, nm):
                c0 = a + (b-a)*j/nm
                if horiz: box(fl,'frame',c0-2,c0+2,mid-3,mid+3,y0+sill,y0+head)
                else: box(fl,'frame',mid-3,mid+3,c0-2,c0+2,y0+sill,y0+head)
            if head - sill > 2.3:
                yt = y0 + head - 0.45
                if horiz: box(fl,'frame',a,b,mid-3,mid+3,yt-0.03,yt+0.03)
                else: box(fl,'frame',mid-3,mid+3,a,b,yt-0.03,yt+0.03)
            # dark surround frame projecting outward (modern box frame)
            if wm >= 0.9 and sill > 0:
                ox, oz = -nx, -nz; d = 15/K; t = 12/K
                if horiz:
                    o0, o1 = sorted((const, const+oz*d))
                    box(fl,'dark',a-t,a,o0,o1,y0+sill-0.12,y0+head+0.12); box(fl,'dark',b,b+t,o0,o1,y0+sill-0.12,y0+head+0.12)
                    box(fl,'dark',a-t,b+t,o0,o1,y0+head,y0+head+0.12); box(fl,'dark',a-t,b+t,o0,o1,y0+sill-0.12,y0+sill)
                else:
                    o0, o1 = sorted((const, const+ox*d))
                    box(fl,'dark',o0,o1,a-t,a,y0+sill-0.12,y0+head+0.12); box(fl,'dark',o0,o1,b,b+t,y0+sill-0.12,y0+head+0.12)
                    box(fl,'dark',o0,o1,a-t,b+t,y0+head,y0+head+0.12); box(fl,'dark',o0,o1,a-t,b+t,y0+sill-0.12,y0+sill)
            cur = b
        seg(cur, hi, y0, y1)

def slab(fl, rects, ytop, th=SLAB, mat='slab'):
    for x0,x1,z0,z1 in rects: box(fl, mat, x0, x1, z0, z1, ytop-th, ytop)

def add_door(fl, axis, c, a, b, y0, h, kind, hinge, swing, mat):
    # axis 'z': wall line z=c running along x from a..b ; axis 'x': wall line x=c along z
    if axis == 'z': p0, p1 = (X(a), Z(c)), (X(b), Z(c))
    else: p0, p1 = (X(c), Z(a)), (X(c), Z(b))
    doors.append({'f': fl, 'kind': kind, 'p0': [round(v,3) for v in p0], 'p1': [round(v,3) for v in p1], 'y': round(y0,3), 'h': round(h,3),
                  'hinge': hinge, 'swing': 1 if swing > 0 else -1, 'axis': axis, 'mat': mat})
INT_DOORS = []
def int_door(fl, axis, c, a, b, hinge, swing, kind='swing'):
    INT_DOORS.append((fl, axis, c, a, b))
    add_door(fl, axis, c, a, b, FL[fl], 2.1, kind, hinge, swing, 'wood' if kind == 'swing' else 'glass')
def cut_segments(fl, segs):
    out = []
    for x0,z0,x1,z1 in segs:
        pieces = [(x0,z0,x1,z1)]
        for (f, axis, c, a, b) in INT_DOORS:
            if f != fl: continue
            nxt = []
            for (u0,v0,u1,v1) in pieces:
                if axis == 'z' and v0 == v1 and abs(v0-c) < 10:
                    lo, hi = min(u0,u1), max(u0,u1)
                    if a < hi and b > lo:
                        if lo < a: nxt.append((lo,v0,a,v1))
                        if b < hi: nxt.append((b,v0,hi,v1))
                        box(fl,'inner',a,b,v0-6,v0+6,FL[fl]+2.1,FL[fl+1]-SLAB); continue
                if axis == 'x' and u0 == u1 and abs(u0-c) < 10:
                    lo, hi = min(v0,v1), max(v0,v1)
                    if a < hi and b > lo:
                        if lo < a: nxt.append((u0,lo,u1,a))
                        if b < hi: nxt.append((u0,b,u1,hi))
                        box(fl,'inner',u0-6,u0+6,a,b,FL[fl]+2.1,FL[fl+1]-SLAB); continue
                nxt.append((u0,v0,u1,v1))
            pieces = nxt
        out += pieces
    return out
# interior doors (from plan swings): (floor, axis, const, from, to, hinge end, swing side)
int_door(1,'z',458,250,470,'a',1,'slide')
int_door(1,'z',860,695,765,'a',1); int_door(1,'z',860,1010,1080,'b',1); int_door(1,'x',1100,250,330,'a',1)
for f in (2,3):
    int_door(f,'x',680,355,440,'b',-1); int_door(f,'z',465,605,685,'b',1); int_door(f,'z',465,262,330,'a',1); int_door(f,'z',860,700,780,'b',1)
int_door(2,'z',465,1140,1225,'a',-1); int_door(2,'x',1235,545,630,'a',1); int_door(2,'x',1480,560,630,'a',1)
int_door(3,'x',1100,360,440,'b',1)
def inner(fl, segs, y0, y1, t=12/K):
    segs = cut_segments(fl, segs)
    for x0,z0,x1,z1 in segs:
        if z0 == z1: box(fl,'inner',min(x0,x1),max(x0,x1),z0-t/2,z0+t/2,y0,y1)
        else: box(fl,'inner',x0-t/2,x0+t/2,min(z0,z1),max(z0,z1),y0,y1)

def rail(fl, segs, y0, h=1.1):
    for x0,z0,x1,z1 in segs:
        if z0 == z1:
            box(fl,'rail',min(x0,x1),max(x0,x1),z0-1,z0+1,y0,y0+h); box(fl,'frame',min(x0,x1),max(x0,x1),z0-3,z0+3,y0+h-0.05,y0+h)
        else:
            box(fl,'rail',x0-1,x0+1,min(z0,z1),max(z0,z1),y0,y0+h); box(fl,'frame',x0-3,x0+3,min(z0,z1),max(z0,z1),y0+h-0.05,y0+h)

# ---------- 1F ----------
slab(1, R1, FL[1], th=FL[1], mat='base')
walls(1, P1, FL[1], FL[2]-SLAB)
inner(1, [(200,458,250,458),(470,458,690,458),(680,120,680,458),(1100,88,1100,340),(1130,345,1535,345),(1440,100,1440,340),
          (1111,340,1111,458),(1120,650,1120,830),(690,860,1111,860),(775,860,775,1043),(497,940,637,940),(630,860,630,940)], FL[1], FL[2]-SLAB)
# ---------- 2F ----------
holes = [ATRIUM] + STAIRHOLE
slab(2, rects_minus(R2 + [(1665,1840,88,960)], holes), FL[2])
walls(2, P2, FL[2], FL[3]-SLAB)
inner(2, [(55,465,600,465),(680,120,680,355),(1100,120,1100,440),(1100,465,1140,465),(1235,465,1235,940),(1330,540,1650,540),
          (1480,550,1480,940),(1485,745,1570,745),(380,470,380,850),(790,570,790,1050),(680,575,790,575),(487,860,700,860),
          (497,940,637,940),(215,655,375,655)], FL[2], FL[3]-SLAB)
rail(2, [(1840,88,1840,960),(1665,88,1840,88),(1665,960,1840,960)], FL[2])
rail(2, [(795,575,985,575),(985,575,985,820),(795,820,985,820)], FL[2])
# balcony stone frame (front facade)
box(2,'dark',1665,1852,88,110,FL[2],FL[3]-0.6)                 # west fin

box(2,'dark',1665,1790,945,960,FL[2],FL[3]-0.6)
box(2,'wall',1838,1854,85,975,FL[2]-0.45,FL[2]+0.05)           # white fascia of balcony slab
box(2,'led',1826,1838,95,940,FL[2]-0.212,FL[2]-0.2)           # LED strip under slab edge
for xc in (1700,1780):
    for zc in (300,480,660,840): box(2,'led',xc,xc+12,zc,zc+12,FL[2]-0.212,FL[2]-0.2)   # downlights over porch
for k in range(26):   # vertical wood slats in front of master bedroom
    zc = 128 + k*12; box(2,'louver',1826,1838,zc,zc+7,FL[2]+0.05,FL[3]-0.6)
# ---------- 3F ----------
TER = [(1410,1810,88,470),(1137,1810,470,960)]
slab(3, rects_minus(R3 + TER, holes), FL[3])
box(3,'wall',1665,1854,85,975,FL[3]-0.6,FL[3]-SLAB+0.02)   # thick white beam over balcony
box(3,'led',1830,1842,95,940,FL[3]-0.612,FL[3]-0.6)
for zc in (250,500,750): box(3,'led',1750,1762,zc,zc+12,FL[3]-0.612,FL[3]-0.6)
walls(3, P3, FL[3], FL[4]-SLAB)
inner(3, [(55,465,600,465),(680,120,680,355),(1100,120,1100,440),(380,470,380,850),(790,570,790,1050),(680,575,790,575),
          (487,860,700,860),(497,940,637,940),(215,655,375,655)], FL[3], FL[4]-SLAB)
rail(3, [(1810,88,1810,960),(1410,88,1810,88),(1255,960,1810,960)], FL[3])
rail(3, [(795,575,985,575),(985,575,985,820),(795,820,985,820)], FL[3])
# ---------- 3F: wood box with round window over the north-east terrace (per new exterior renders) ----------
WY0, WY1 = FL[3], FL[3] + 3.1
def round_wall(fl, m, x0, x1, z0, z1, y0, y1, cz, cy, r_m):
    r = r_m / K * 100; dy = 0.04; y = y0
    while y < y1 - 1e-6:
        yt = min(y + dy, y1); ym = (y + yt) / 2
        if abs(ym - cy) < r_m:
            w = math.sqrt(r_m**2 - (ym - cy)**2) / K * 100
            box(fl, m, x0, x1, z0, cz - w, y, yt); box(fl, m, x0, x1, cz + w, z1, y, yt)
        else: box(fl, m, x0, x1, z0, z1, y, yt)
        y = yt
ROUND = {'x': X(1472), 'y': FL[3] + 1.55, 'z': Z(715), 'r': 0.85}
round_wall(3, 'wood', 1465, 1480, 470, 960, WY0, WY1, 715, ROUND['y'], ROUND['r'])
box(3, 'glass', 1460, 1463, 715 - 90, 715 + 90, ROUND['y'] - 0.9, ROUND['y'] + 0.9)
box(3, 'wood', 1137, 1480, 470, 485, WY0, WY1); box(3, 'wood', 1137, 1480, 945, 960, WY0, WY1)
box(3, 'wall', 1120, 1515, 455, 975, WY1, WY1 + 0.2)                 # thin white roof plate with overhang
box(3, 'led', 1495, 1507, 470, 960, WY1 - 0.012, WY1)
box(3, 'wall', 1410, 1520, 88, 470, FL[3] + 2.6, FL[3] + 2.78)        # entrance canopy (出入口雨遮)
for zc in (230, 380): box(3, 'led', 1470, 1482, zc, zc + 12, FL[3] + 2.588, FL[3] + 2.6)
# ---------- 4F floor (old roof) ----------
slab(4, rects_minus(R3, [ATRIUM] + STAIRHOLE), FL[4])
# skylight over the atrium on a 60 cm upstand, so nobody walks onto the glass
for bx_ in [(795,985,575,585),(795,985,810,820),(795,805,575,820),(975,985,575,820)]: box(4,'wall',*bx_,FL[4],FL[4]+0.6)
box(4,'glass',805,975,585,810,FL[4]+0.6,FL[4]+0.64)
box(4,'frame',795,985,575,585,FL[4]+0.6,FL[4]+0.66); box(4,'frame',795,985,810,820,FL[4]+0.6,FL[4]+0.66)
rail(4, [(690,310,790,310),(690,108,690,310)], FL[4])            # guard rails around the stair well on 4F
P4 = [(498,88),(1096,88),(1096,573),(498,573)]
OPEN[4] = [(88,830,945,0.9,2.6),(88,580,700,0.9,2.4),(1096,385,460,0,2.3),(573,571,659,0,2.3),(498,130,470,0,2.5)]
walls(4, P4, FL[4], FL[5]-SLAB)
slab(5, [(478,1116,68,593)], FL[5])                                   # 4F roof slab with overhang
box(5,'wall',498,1096,88,103,FL[5],FL[5]+0.3); box(5,'wall',498,1096,558,573,FL[5],FL[5]+0.3)
box(5,'wall',498,513,88,573,FL[5],FL[5]+0.3); box(5,'wall',1081,1096,88,573,FL[5],FL[5]+0.3)
for zc in (200,350,480): box(4,'led',470,482,zc,zc+12,FL[5]-0.212,FL[5]-0.2)
# white metal railings around the roof terraces
def railing(fl, segs, y0, h=1.1):
    for x0,z0,x1,z1 in segs:
        horiz = z0 == z1
        a, b = (min(x0,x1), max(x0,x1)) if horiz else (min(z0,z1), max(z0,z1))
        c = z0 if horiz else x0
        def bx(p0, p1, q0, q1, ya, yb):
            if horiz: box(fl,'railw',p0,p1,q0,q1,ya,yb)
            else: box(fl,'railw',q0,q1,p0,p1,ya,yb)
        bx(a, b, c-3, c+3, y0+h-0.05, y0+h); bx(a, b, c-2, c+2, y0+0.08, y0+0.12)
        n = int((b-a)*K/100/0.12)
        for i in range(n+1):
            p = a + (b-a)*i/max(n,1); bx(p-1, p+1, c-1, c+1, y0+0.1, y0+h-0.05)
        m = int((b-a)*K/100/1.5)
        for i in range(m+1):
            p = a + (b-a)*i/max(m,1); bx(p-2.5, p+2.5, c-2.5, c+2.5, y0, y0+h)
RF_EDGE = [(55,95,1410,95),(1403,88,1403,470),(1137,463,1410,463),(1144,470,1144,1058),(487,1051,1137,1051),(494,860,494,1058),
           (200,853,487,853),(207,470,207,860),(55,463,200,463),(62,88,62,470)]
for e in RF_EDGE: box(4,'wall',min(e[0],e[2])-4,max(e[0],e[2])+4,min(e[1],e[3])-4,max(e[1],e[3])+4,FL[4],FL[4]+0.25)
railing(4, [(x0,z0,x1,z1) for x0,z0,x1,z1 in RF_EDGE], FL[4]+0.25, 0.85)
# ---------- carport, entrance portal & boundary walls ----------
box(1,'wall',1665,2290,0,1180,3.30,3.55)                              # carport roof
box(1,'grey',2280,2296,0,1180,3.0,3.58)                                # fascia
for xc in (1800,1950,2100,2230):
    for zc in (420,700,980): box(1,'led',xc,xc+12,zc,zc+12,3.288,3.30)
box(1,'wall',2230,2290,1130,1215,0,3.30)                               # east pillar wall
box(1,'grey',2230,2290,-5,40,0,3.30); box(1,'grey',2230,2290,135,300,0,3.30); box(1,'grey',2230,2290,40,135,2.4,3.30)
add_door(1,'x',2265,42,133,0,2.4,'swing','a',-1,'wood')                 # wooden pedestrian door
box(1,'frame',2296,2299,120,124,1.0,1.4)
for zc in (165,200,235,270): box(1,'grey',2290,2300,zc,zc+12,0,3.0)    # vertical fins on portal
box(1,'led',2296,2300,32,40,2.0,2.2)
box(0,'wall',-125,2230,-20,-5,0,1.8)                                   # west boundary wall
box(0,'wall',-125,-110,-20,1220,0,1.8)                                 # south boundary wall
box(0,'wall',-125,2230,1205,1220,0,1.8)                                # east boundary wall
for xc in range(-60, 2200, 240): box(0,'led',xc,xc+6,1196,1205,0.0,0.35)   # garden bollard lights

# elevator shaft through floors
for fl in (1,2,3,4):
    y0, y1 = FL[fl], FL[fl+1]-SLAB
    box(fl,'inner',795,810,228,440,y0,y1); box(fl,'inner',967,982,228,440,y0,y1); box(fl,'inner',795,982,228,243,y0,y1)
    box(fl,'inner',795,830,425,440,y0,y1); box(fl,'inner',945,982,425,440,y0,y1); box(fl,'inner',830,945,425,440,y0+2.1,y1)
    box(fl,'frame',830,945,433,436,y0,y0+2.1)
# ---------- stairs ----------
def stairs(fl, n1, n2, n3, height):
    r = height / (n1+n2+n3+2); base = FL[fl]; k = 0
    def step(px0,px1,pz0,pz1):
        nonlocal k
        k += 1; top = base + k*r
        box(fl,'stair',px0,px1,pz0,pz1,top-0.06-(0 if k>1 else 0),top)
        box(fl,'stair2',px0,px1,pz0,pz1,max(base,top-r-0.18),top-0.06)
    z0 = 228 + 20*n1 if fl == 1 else 310
    d = (z0-228)/n1
    for i in range(n1): step(690,790,z0-(i+1)*d,z0-i*d)
    step(690,790,108,228)
    d = (985-790)/n2
    for i in range(n2): step(790+i*d,790+(i+1)*d,108,228)
    step(985,1085,108,228)
    d = (355-228)/n3
    for i in range(n3): step(985,1085,228+i*d,228+(i+1)*d)
stairs(1, 7, 9, 5, FL[2]-FL[1])
stairs(2, 4, 8, 5, FL[3]-FL[2])
stairs(3, 4, 8, 5, FL[4]-FL[3])
for fl in (2, 3, 4): rail(fl, [(1087,108,1087,355)], FL[fl])     # guard rail along the open stair well

# ---------- furniture (from plan drawings, simplified) ----------
def F(fl, m, x0, x1, z0, z1, h, y=0.0): box(fl, m, x0, x1, z0, z1, FL[fl]+y, FL[fl]+y+h)
def chair(fl, x0, z0, back):   # 45x45 cm seat, back on side 'n','s','e','w'
    w = 45/K; F(fl,'furn',x0,x0+w,z0,z0+w,0.45)
    b = 6/K
    if back=='w': F(fl,'furn',x0,x0+w,z0,z0+b,0.45,0.45)
    if back=='e': F(fl,'furn',x0,x0+w,z0+w-b,z0+w,0.45,0.45)
    if back=='s': F(fl,'furn',x0,x0+b,z0,z0+w,0.45,0.45)
    if back=='n': F(fl,'furn',x0+w-b,x0+w,z0,z0+w,0.45,0.45)
def bed(fl, x0, x1, z0, z1, head):   # head: 'w' (low z) or 'e' (high z)
    F(fl,'furn',x0,x1,z0,z1,0.3); F(fl,'linen',x0+3,x1-3,z0+3,z1-3,0.22,0.3)
    hz = (z0-12, z0) if head=='w' else (z1, z1+12)
    F(fl,'fabric',x0,x1,hz[0],hz[1],1.05)
    pz = (z0+5, z0+30) if head=='w' else (z1-30, z1-5)
    F(fl,'linen',x0+10,(x0+x1)/2-5,pz[0],pz[1],0.12,0.52); F(fl,'linen',(x0+x1)/2+5,x1-10,pz[0],pz[1],0.12,0.52)
def toilet(fl, x0, z0): F(fl,'sanitary',x0,x0+40,z0,z0+65,0.42); F(fl,'sanitary',x0,x0+40,z0,z0+18,0.38,0.42)
def tub(fl, x0, x1, z0, z1): F(fl,'sanitary',x0,x1,z0,z1,0.55)
def sink(fl, x0, x1, z0, z1): F(fl,'furn',x0,x1,z0,z1,0.8); F(fl,'sanitary',x0+5,x1-5,z0+5,z1-5,0.06,0.8)
# 1F
F(1,'furn',250,610,105,165,0.85); F(1,'counter',250,610,105,165,0.04,0.85); F(1,'furn',250,610,105,135,0.7,1.5)   # kitchen counter + wall cabinets
F(1,'furn',612,668,160,278,2.2); F(1,'steel',600,668,285,355,1.85); F(1,'steel',600,668,365,435,1.85)
F(1,'furn',275,505,258,342,0.86); F(1,'counter',275,505,258,342,0.04,0.86)
for z in (345,):
    chair(1,300,345,'e'); chair(1,370,345,'e')
F(1,'furn',390,487,585,815,0.04,0.72); F(1,'furn',395,405,590,600,0.72); F(1,'furn',472,482,590,600,0.72); F(1,'furn',395,405,800,810,0.72); F(1,'furn',472,482,800,810,0.72)
for zc in (610,690,770):
    chair(1,330,zc,'s'); chair(1,500,zc,'n')
F(1,'furn',342,540,818,845,0.9)
F(1,'furn',700,1060,565,592,1.0); F(1,'furn',710,737,592,680,1.0); F(1,'furn',1035,1062,592,680,1.0)   # wine display cabinets
F(1,'fabric',815,960,630,688,0.42)
F(1,'furn',1155,1510,362,402,0.5)    # TV cabinet
F(1,'fabric',1290,1490,720,815,0.42); F(1,'fabric',1290,1490,790,815,0.45,0.42)   # sofa
F(1,'fabric',1160,1260,720,815,0.42); F(1,'fabric',1160,1260,790,815,0.4,0.42); F(1,'fabric',1520,1617,720,815,0.42); F(1,'fabric',1520,1617,790,815,0.4,0.42)
F(1,'furn',1300,1480,560,660,0.4)    # coffee table
F(1,'furn',1150,1220,812,852,0.55); F(1,'furn',1620,1648,700,790,0.55)
F(1,'furn',1235,1330,130,245,0.04,0.68); F(1,'furn',1275,1290,180,195,0.68)   # tea table
for (x,z,b) in ((1170,110,'n'),(1170,195,'n'),(1340,110,'s'),(1340,195,'s')): chair(1,x,z,b)
F(1,'furn',1450,1490,200,335,2.1)     # shoe cabinet
toilet(1,505,875); sink(1,690,750,995,1040)
# 2F + 3F shared rooms
for fl in (2,3):
    bed(fl,355,535,165,300,'w'); F(fl,'furn',295,345,125,165,0.5); F(fl,'furn',545,595,125,165,0.5)
    F(fl,'furn',130,270,125,180,0.04,0.72); F(fl,'furn',135,145,130,140,0.72); F(fl,'furn',255,265,130,140,0.72); chair(fl,175,195,'e')
    F(fl,'furn',612,668,120,345,2.3)
    bed(fl,485,640,670,805,'e'); F(fl,'furn',725,785,578,735,2.3)
    F(fl,'furn',395,495,478,535,0.04,0.72); chair(fl,420,545,'e')
    toilet(fl,318,570); sink(fl,330,372,480,535); tub(fl,230,362,760,825)
    toilet(fl,505,875); sink(fl,690,750,995,1040)
# 2F master suite
bed(2,1340,1515,170,300,'w'); F(2,'furn',1270,1325,125,165,0.5); F(2,'furn',1530,1585,125,165,0.5)
F(2,'furn',1100,1245,125,180,0.04,0.72); chair(2,1145,195,'e'); F(2,'fabric',1360,1495,315,355,0.45)
F(2,'furn',1415,1475,650,885,2.3); F(2,'furn',1250,1475,885,940,2.3); F(2,'furn',1245,1315,650,780,0.75)
sink(2,1605,1645,560,665); toilet(2,1590,690); tub(2,1500,1630,855,915)
# 2F planter (花台) and window seats (臥榻)
box(2,'wall',113,200,470,860,FL[2]-0.25,FL[2]); box(2,'wall',113,125,470,860,FL[2],FL[2]+0.6)
box(2,'wall',113,200,470,482,FL[2],FL[2]+0.6); box(2,'wall',113,200,848,860,FL[2],FL[2]+0.6); box(2,'plant',125,198,482,848,FL[2],FL[2]+0.75)
for fl in (2,3): F(fl,'furn',75,135,110,450,0.42); F(fl,'linen',78,132,113,447,0.08,0.42)
# 3F shrine room & meditation terrace
F(3,'furn',1105,1165,180,385,1.1); F(3,'counter',1105,1165,180,385,0.04,1.1); F(3,'furn',1180,1250,228,335,0.8)
chair(3,1575,615,'n'); chair(3,1575,715,'n')

# ---------- labels ----------
labels = [
 (4,'多功能室(健身房)',800,330),(4,'屋頂平台',1250,280),(4,'屋頂平台',820,800),(4,'陽台',450,330),(4,'屋頂平台',230,280),
 (1,'廚房 5.3坪',430,280),(1,'餐廳 5.7坪',440,650),(1,'梯廳 5.2坪',900,720),(1,'客廳 10.3坪',1380,620),(1,'和室 3.5坪',1270,200),
 (1,'玄關 1.5坪',1550,200),(1,'儲藏室 1.9坪',900,960),(1,'浴廁 1.5坪',560,960),(1,'電梯',890,330),
 (2,'次臥 6.7坪',380,300),(2,'主臥 7.3坪',1350,300),(2,'小孩房 4.4坪',560,650),(2,'衣帽間 2.9坪',1360,780),(2,'天井',890,700),
 (2,'多功能',920,930),(2,'陽台 3.8坪',1750,520),(2,'浴室 1.9坪',290,560),(2,'浴室 2.0坪',1560,820),(2,'浴廁 1.6坪',560,960),
 (3,'次臥 6.7坪',380,300),(3,'神明廳 3.3坪',1260,280),(3,'小孩房 4.4坪',560,650),(3,'冥想空間/露台 8.2坪',1400,700),(3,'露台 7.0坪',1720,300),
 (3,'多功能',920,930),(3,'天井',890,700),
]
lab = [{'f':f,'t':t,'x':round(X(px),2),'z':round(Z(pz),2),'y':round(FL[f]+1.5,2)} for f,t,px,pz in labels]
site = [[round(X(a),2),round(Z(b),2)] for a,b in [(-112,-5),(2450,-5),(2325,1220),(-245,1205)]]
cars = [[round(X(2010),2),round(Z(z),2)] for z in (475,750,1025)]
trees = [[round(X(-60),2),round(Z(z),2)] for z in (170,330,450,560,700,860,1040)] + [[round(X(x),2),round(Z(1180),2)] for x in (1260,1460,1600)]
people = [ {'x':round(X(1720),2),'z':round(Z(330),2),'y':0,'ry':-1.57},{'x':round(X(1300),2),'z':round(Z(720),2),'y':FL[1],'ry':0.6},
           {'x':round(X(1550),2),'z':round(Z(800),2),'y':FL[3],'ry':2.5},{'x':round(X(-30),2),'z':round(Z(620),2),'y':0,'ry':1.2}]
tank = {'x':round(X(800),2),'z':round(Z(420),2),'y':FL[5]}
round_ = {'x':round(ROUND['x'],2),'y':round(ROUND['y'],2),'z':round(ROUND['z'],2),'r':ROUND['r']}
spawn = {'x':round(X(1900),2),'z':round(Z(190),2),'ry':1.57}
data = {'FL':FL,'boxes':boxes,'labels':lab,'site':site,'cars':cars,'trees':trees,'people':people,'spawn':spawn,'tank':tank,'round':round_,'doors':doors}
json.dump(data, open(os.path.join(OUT,'house.json'),'w'), ensure_ascii=False, separators=(',',':'))
print(len(boxes),'boxes')

# ---------- exports: OBJ + GLB ----------
COL = {'grey':(0.42,0.42,0.43,1),'railw':(0.93,0.93,0.92,1),'plant':(0.30,0.45,0.22,1),'furn':(0.72,0.58,0.42,1),'fabric':(0.50,0.52,0.55,1),'linen':(0.95,0.94,0.92,1),'sanitary':(0.97,0.97,0.97,1),'steel':(0.62,0.63,0.65,1),'counter':(0.22,0.22,0.23,1),'dark':(0.27,0.27,0.27,1),'wood':(0.55,0.36,0.22,1),'led':(1,0.85,0.6,1),'stoneclad':(0.42,0.38,0.34,1),'doorglass':(0.55,0.70,0.80,0.25),'wall':(0.94,0.93,0.90,1),'stone':(0.62,0.60,0.56,1),'glass':(0.55,0.70,0.80,0.35),'frame':(0.18,0.18,0.19,1),
       'slab':(0.85,0.84,0.82,1),'base':(0.70,0.69,0.66,1),'inner':(0.97,0.96,0.94,1),'rail':(0.70,0.82,0.88,0.3),
       'louver':(0.62,0.42,0.26,1),'stair':(0.55,0.42,0.30,1),'stair2':(0.80,0.79,0.77,1)}
# closed door leaves go into the OBJ/GLB exports (the website animates them itself)
for d in doors:
    (ax, az), (bx, bz) = d['p0'], d['p1']; t = 0.025
    x0, x1, z0, z1 = min(ax, bx), max(ax, bx), min(az, bz), max(az, bz)
    if d['axis'] == 'z': z0 -= t; z1 += t
    else: x0 -= t; x1 += t
    boxes.append([d['f'], 'wood' if d['kind'] == 'swing' else 'glass', round(x0,3), d['y'], round(z0,3), round(x1,3), round(d['y'] + d['h'] - 0.02, 3), round(z1,3)])
mats = sorted({b[1] for b in boxes})
FLN = {0:'Site',1:'1F',2:'2F',3:'3F',4:'4F',5:'RF'}
def cube(b):
    _,_,x0,y0,z0,x1,y1,z1 = b
    v = [(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
    faces = [((0,3,2,1),(0,0,-1)),((4,5,6,7),(0,0,1)),((0,4,7,3),(-1,0,0)),((1,2,6,5),(1,0,0)),((0,1,5,4),(0,-1,0)),((3,7,6,2),(0,1,0))]
    return v, faces
with open(os.path.join(OUT,'house.mtl'),'w') as f:
    for m in mats:
        r,g,b,a = COL[m]; f.write(f'newmtl {m}\nKd {r} {g} {b}\nd {a}\n\n')
with open(os.path.join(OUT,'house.obj'),'w') as f:
    f.write('# Chung residence massing model, meters, Y up, +X north, +Z east\nmtllib house.mtl\n')
    vi = 1
    for fl in (0,1,2,3,4,5):
        for m in mats:
            bs = [b for b in boxes if b[0]==fl and b[1]==m]
            if not bs: continue
            f.write(f'g {FLN[fl]}_{m}\nusemtl {m}\n')
            for b in bs:
                v, faces = cube(b)
                for p in v: f.write('v %.3f %.3f %.3f\n' % p)
                for q,_ in faces: f.write('f %d %d %d %d\n' % tuple(vi+i for i in q))
                vi += 8
# GLB: one node per floor, one primitive per material
bin_ = bytearray(); views=[]; accs=[]; meshes=[]; nodes=[]
def add(data, target, comp, typ, count, mn=None, mx=None):
    while len(bin_)%4: bin_.append(0)
    off = len(bin_); bin_.extend(data)
    views.append({'buffer':0,'byteOffset':off,'byteLength':len(data),'target':target})
    a = {'bufferView':len(views)-1,'componentType':comp,'count':count,'type':typ}
    if mn: a['min']=mn; a['max']=mx
    accs.append(a); return len(accs)-1
for fl in (0,1,2,3,4,5):
    prims=[]
    for mi,m in enumerate(mats):
        bs = [b for b in boxes if b[0]==fl and b[1]==m]
        if not bs: continue
        P=[];N=[];I=[]
        for b in bs:
            v, faces = cube(b)
            for q,n in faces:
                s=len(P)
                for i in q: P.append(v[i]); N.append(n)
                I += [s,s+1,s+2,s,s+2,s+3]
        pa = add(b''.join(struct.pack('<3f',*p) for p in P),34962,5126,'VEC3',len(P),[min(p[i] for p in P) for i in range(3)],[max(p[i] for p in P) for i in range(3)])
        na = add(b''.join(struct.pack('<3f',*n) for n in N),34962,5126,'VEC3',len(N))
        ia = add(b''.join(struct.pack('<I',i) for i in I),34963,5125,'SCALAR',len(I))
        prims.append({'attributes':{'POSITION':pa,'NORMAL':na},'indices':ia,'material':mi})
    meshes.append({'name':FLN[fl],'primitives':prims}); nodes.append({'name':FLN[fl],'mesh':len(meshes)-1})
materials=[]
for m in mats:
    r,g,b,a = COL[m]; mm={'name':m,'pbrMetallicRoughness':{'baseColorFactor':[r,g,b,a],'metallicFactor':0,'roughnessFactor':0.9}}
    if a<1: mm['alphaMode']='BLEND'; mm['doubleSided']=True
    materials.append(mm)
while len(bin_)%4: bin_.append(0)
gl={'asset':{'version':'2.0','generator':'chung-house gen.py'},'scene':0,'scenes':[{'nodes':list(range(len(nodes)))}],'nodes':nodes,'meshes':meshes,
    'materials':materials,'accessors':accs,'bufferViews':views,'buffers':[{'byteLength':len(bin_)}]}
js=json.dumps(gl).encode();
while len(js)%4: js+=b' '
with open(os.path.join(OUT,'house.glb'),'wb') as f:
    f.write(struct.pack('<III',0x46546C67,2,12+8+len(js)+8+len(bin_)))
    f.write(struct.pack('<II',len(js),0x4E4F534A)); f.write(js)
    f.write(struct.pack('<II',len(bin_),0x004E4942)); f.write(bin_)
