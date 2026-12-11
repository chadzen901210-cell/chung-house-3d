# 鍾宅 3D 模型

依鍾宅平立面圖描繪的量體模型,外觀依設計師 3D 外觀圖補上材質細節。

- 開 `index.html` 即可在瀏覽器旋轉檢視(需要用網頁伺服器開,例如 GitHub Pages)。
- 功能:環繞展示、黃昏打燈、各樓層單獨看、175 公分視角第一人稱、量測、參照物。
- 下載:`house.glb`(glTF)、`house.zip`(OBJ + MTL)。單位公尺,Y 朝上,+X 朝北,+Z 朝東。
- 改模型:編輯 `tools/gen.py` 後執行 `python3 tools/gen.py .` 重新產生 house.json / glb / obj。

平面尺寸誤差約 ±5–15 公分;窗戶高度、內牆與外牆材質為推估。
