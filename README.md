# 琴房地图 · 上海音乐学院（零陵路校区）· 学生自建非官方项目

Mobile-first 琴房查询应用：11F / 12F / 13F 共用同一物理楼层平面，搜索或点选琴房查看信息。

> ⚠️ 当前地图几何与房间调查数据均为**明确标注的占位内容（PLACEHOLDER）**，未与真实楼层平面核对，不代表真实校园。

## 本地运行

```bash
npm install
npm run dev      # 开发服务器
npm run build    # 产出 dist/（含 tsc -b 严格类型检查）
npm run preview
```

## 技术栈

React 19 + TypeScript（strict）+ Vite + SVG。纯静态可部署，无后端 / 登录 / 数据库。PWA-ready 架构（纯客户端，后续加 manifest + service worker 即可）。

## 架构（关注点分离）

```
src/
  types.ts                 # 数据模型（唯一 schema 来源）+ roomIdOf 等纯函数
  data/
    geometry.ts            # ⚠️ 占位 SVG 几何：三层共用一份物理平面
    rooms.ts               # ⚠️ 占位房间数据 + 搜索解析（parseRoomQuery）
  components/
    FloorSelector.tsx      # 11F / 12F / 13F 切换
    FloorMap.tsx           # 可复用 SVG 地图：房间/走廊/楼梯/电梯，缩放平移
    RoomSearch.tsx         # 房间号搜索
    RoomDetailSheet.tsx    # 底部详情面板（缺失字段隐藏）
    ContactFooter.tsx      # 联系开发者（DEVELOPER_EMAIL 占位常量）
  App.tsx                  # 组装；选中状态 = 物理房间后缀
  index.css                # 设计系统（白底 / 深色文字 / 蓝色主色）
```

## 楼层无关的房间身份

- 物理房间位置用 **2 位后缀**（`"01"`）标识，三层共用一份几何（key = suffix）。
- 完整房间号 = 楼层号 + 后缀（`roomIdOf('12F','05') → "1205"`）。
- 切换楼层保留选中的物理房间：选中状态存 suffix，同一位置在新楼层自动显示新房间号（如 1205 → 1305）。

## 数据模型（`src/types.ts`）

- `RoomGeometry { suffix, x, y, width, height }` — 三层共享
- `FloorPlanGeometry { canvas, rooms, corridors, stairs, elevators }`
- `RoomAttributes { areaSqm?, sizeCategory?, windows?, notes? }` — 全部可选
- `RoomRecord { suffix, shared?, byFloor? }` — 属性可按物理位置共享，也可按楼层覆盖

**不虚构数据**：属性缺失时详情面板显示「未知」或整行隐藏。

## 如何导入真实数据

1. **地图底图（已接入）**：`public/maps/practice_room_floorplan_clean_2d.{svg,png}` 是清理后的真实平面栅格底图（viewBox 0 0 2464 744，透视校正，未虚构房间数据）。`FloorMap` 将其作为底图层渲染（`FloorPlanGeometry.base`）。**注意：该 SVG 为栅格底图，不含任何描摹的矢量房间路径**。
2. **几何数据变更说明（本次）**：`src/data/geometry.ts` 的 canvas 改为真实底图尺寸（2464×744）；占位的走廊/楼梯/电梯假图形已移除（真实底图中可见，避免误导）；房间命中区仍为**未核对的虚线占位矩形**（数量/位置与真实房间无关），仅用于保住选中/搜索/跨层交互。逐间描摹核对后，用真实多边形（key = 2 位后缀）替换 `rooms` 数组，UI 无需改动。
3. **真实房间数据**：修改 `src/data/rooms.ts` 的 `roomRecords`。真实房间号确认后，保持后缀与几何 key 一致；属性填 `shared`（各层相同）或 `byFloor`（按层不同）。**房间编号尚未调查，当前后缀不是真实房号。**
4. **新增属性**：在 `RoomAttributes` 加可选字段，在 `RoomDetailSheet` 加一行 `Row`；缺失自动隐藏。
5. **楼层配置**：`FLOOR_IDS`（`src/types.ts`）；房间号规则如变化改 `roomIdOf` / `parseRoomQuery`。
6. **联系邮箱**：`ContactFooter.tsx` 的 `DEVELOPER_EMAIL`。

## 测试结果（2026-12-12 浏览器实测）

- ✅ `npm run build`（含 tsc -b strict）通过
- ✅ 三层共用同一几何，房间号随楼层显示 1101… / 1201… / 1301…
- ✅ 搜索 `1205` → 自动切到 12F 并选中高亮 1205，面板打开显示「调查数据：未知」
- ✅ 切到 13F：选中保留，显示 1305（物理房间身份跨层保持）
- ✅ 地图点击 1301 → 面板正确打开
- ✅ 非法搜索 `9999` → 显示「未找到该房间」错误提示
- ✅ 滚轮缩放（scale 1→1.15，以指针为中心）与拖动平移正常

## 未完成 / 需确认

- [ ] 真实房间号清单（**需你确认**：当前后缀 01–14 仅为占位）
- [ ] 真实楼层平面 SVG 几何（**需原始平面图**；走廊/楼梯/电梯位置同样为占位）
- [ ] 真实调查数据（面积/窗户/备注）
- [ ] 真实开发者邮箱
- [ ] PWA manifest + service worker
- [ ] 真机双指捏合缩放手感调优
