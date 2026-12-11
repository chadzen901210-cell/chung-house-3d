# Chung house 3D 模型

依 Chung house 新版平面圖(1F–4F)描繪的模型,外觀依設計師渲染圖補上材質細節(白牆、木紋格柵、圓窗木牆、車棚、屋頂白欄杆)。

- 開 `index.html` 即可在瀏覽器旋轉檢視(需要用網頁伺服器開,例如 GitHub Pages)。
- 功能:環繞展示、黃昏打燈、高畫質、照片模式(路徑追蹤)、各樓層單獨看、175 公分視角第一人稱(有碰撞、重力、可走樓梯)、每扇門可開關、量測、參照物。
- 下載:`house.glb`(glTF)、`house.zip`(OBJ + MTL)。單位公尺,Y 朝上,+X 朝北,+Z 朝東。
- 改模型:編輯 `tools/gen.py` 後執行 `python3 tools/gen.py .` 重新產生 house.json / glb / obj;`tools/tex.py` 產生 `tex/` 材質貼圖。

平面尺寸誤差約 ±5–15 公分;4F 樓高、窗戶高度、內牆與外牆材質為推估。
