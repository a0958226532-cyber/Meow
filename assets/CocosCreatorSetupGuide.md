# Cocos Creator 美术资源绑定完整教程

## 第一步:准备美术资源

### 1.1 创建资源文件夹结构

在 Cocos Creator 的**资源管理器**中,确保 `assets` 下有以下文件夹:

```
assets/
├── textures/           # 图片资源
│   ├── ui/            # UI图片
│   ├── characters/    # 角色图片
│   ├── items/         # 物品图片
│   └── backgrounds/   # 背景图片
├── audio/             # 音频文件
│   ├── bgm/          # 背景音乐
│   └── sfx/          # 音效
├── prefabs/          # 预制体(稍后创建)
└── scenes/           # 场景文件(稍后创建)
```

### 1.2 导入美术资源

**方法:**
1. 将你的图片文件(png/jpg)拖拽到对应的文件夹
2. 或者右键文件夹 → 导入资源 → 选择文件

**需要的图片资源:**
```
建议尺寸:
- UI按钮: 200x60 像素
- 图标: 64x64 像素
- 角色: 128x128 像素
- 货架: 128x128 像素
- 背景: 1920x1080 像素
```

---

## 第二步:创建主场景

### 2.1 创建新场景

1. 在**资源管理器**中,右键点击 `scenes` 文件夹
2. 选择 **创建 → Scene场景**
3. 命名为 `ShopScene`
4. 双击打开场景

### 2.2 设置场景根节点

1. 选中根节点 `Canvas` (如果没有,创建一个)
2. 在**属性检查器**中设置:
   - 设计分辨率: 1280 x 720
   - 适配模式: Fit Height / Fit Width

---

## 第三步:创建管理器节点

### 3.1 创建 Managers 节点

1. 在**层级管理器**中,右键点击场景根节点
2. 选择 **创建 → 创建空节点**
3. 命名为 `Managers`
4. 选中 `Managers` 节点,在**属性检查器**点击 **添加组件**
5. 搜索并添加以下组件:
   - `GameManager`
   - `WalletManager`
   - `InventoryManager`
   - `SaveManager`
   - `AudioManager`
   - `ObjectPool`
   - `SceneManager`

**重要:** 这些管理器组件不需要设置属性引用

### 3.2 创建 GridManager 节点

1. 右键 `Managers` → 创建空节点 → 命名为 `GridManager`
2. 添加 `GridManager` 组件
3. 设置属性:
   - Grid Width: 10
   - Grid Height: 10
   - Cell Size: 64

---

## 第四步:创建UI系统

### 4.1 创建 Canvas (如果没有)

1. 右键场景 → **创建 → 2D对象 → Canvas**
2. 设置 Canvas 组件:
   - 设计分辨率: 1280 x 720
   - 适配模式: FIT_HEIGHT

### 4.2 创建 TopUIBar

1. 选中 Canvas → 右键 → **创建 → 创建空节点**
2. 命名为 `TopUIBar`
3. 添加 `TopUIBar` 组件
4. **添加子节点:**

#### a) 金币显示
- 右键 TopUIBar → **创建 → 2D对象 → Label**
- 命名为 `FishDriedLabel`
- 设置属性:
  - 字体大小: 24
  - 颜色: 黄色 (255, 215, 0)
  - 文本: "小鱼干: 1000"

#### b) 声望显示
- 创建 Label → 命名为 `ReputationLabel`
- 设置属性:
  - 字体大小: 24
  - 颜色: 紫色
  - 文本: "声望: 0"

#### c) 等级显示
- 创建 Label → 命名为 `LevelLabel`
- 设置属性:
  - 字体大小: 24
  - 颜色: 白色
  - 文本: "等级: 路边摊"

#### d) 暂停按钮
- 右键 TopUIBar → **创建 → 2D对象 → Button**
- 命名为 `PauseButton`
- 设置位置: (500, 300)
- 调整按钮大小

#### e) 倍速按钮
- 创建 Button → 命名为 `SpeedButton`
- 设置位置: (420, 300)
- 修改按钮文字为 "x1"

**绑定引用:**
- 选中 `TopUIBar` 节点
- 在**属性检查器**中找到 `TopUIBar` 组件
- 将上面创建的子节点拖拽到对应的属性框:
  - Fish Dried Label → 拖入 `FishDriedLabel`
  - Reputation Label → 拖入 `ReputationLabel`
  - Level Label → 拖入 `LevelLabel`
  - Pause Button → 拖入 `PauseButton`
  - Speed Button → 拖入 `SpeedButton`

### 4.3 创建 BottomMenuBar

1. 选中 Canvas → 创建空节点 → 命名为 `BottomMenuBar`
2. 添加 `BottomMenuBar` 组件
3. 设置位置: (0, -300)
4. **创建5个按钮:**
   - BuildButton (建造)
   - PurchaseButton (进货)
   - HandbookButton (图鉴)
   - StaffButton (员工)
   - BackyardButton (后院)

**步骤:**
- 右键 BottomMenuBar → **创建 → 2D对象 → Button**
- 命名并调整位置:
  - BuildButton: (-300, 0)
  - PurchaseButton: (-150, 0)
  - HandbookButton: (0, 0)
  - StaffButton: (150, 0)
  - BackyardButton: (300, 0)

**绑定引用:**
- 选中 `BottomMenuBar` 节点
- 将5个按钮拖入对应的属性框

---

## 第五步:创建货架预制体

### 5.1 创建普通货架

1. 在**层级管理器**中,右键场景 → **创建 → 2D对象 → Sprite**
2. 命名为 `NormalShelf`
3. **设置属性:**
   - 位置: (0, 0)
   - 大小: 64 x 64

4. **添加图片:**
   - 如果有货架图片: 在 Sprite 组件的 "Sprite Frame" 中选择
   - 如果没有: 使用默认的白色方块,稍后替换

5. **添加组件:**
   - 在属性检查器点击 **添加组件**
   - 搜索并添加 `ShelfController`

6. **添加碰撞体:**
   - 点击 **添加组件 → BoxCollider**
   - 设置大小: 64 x 64

7. **保存为预制体:**
   - 将 `NormalShelf` 节点从**层级管理器**拖拽到 `assets/prefabs` 文件夹
   - 命名为 `NormalShelf`

### 5.2 创建其他货架

重复上述步骤创建:
- `Fridge` (冷鲜柜) - 使用蓝色图片
- `Warmer` (保温柜) - 使用红色图片
- `Display` (展品柜) - 使用粉色图片

---

## 第六步:创建顾客预制体

1. 创建 Sprite → 命名为 `Customer`
2. 设置大小: 64 x 64
3. 添加 `CustomerController` 组件
4. 添加 `BoxCollider` 碰撞体
5. 保存为预制体到 `prefabs` 文件夹

---

## 第七步:创建建造系统节点

1. 在**层级管理器**中创建空节点 → 命名为 `BuildSystem`
2. 添加 `BuildSystem` 组件
3. **绑定预制体引用:**
   - 选中 `BuildSystem` 节点
   - 在属性检查器找到 `BuildSystem` 组件
   - 将创建的货架预制体拖入对应位置:
     - Normal Shelf Prefab → `NormalShelf` 预制体
     - Fridge Prefab → `Fridge` 预制体
     - Warmer Prefab → `Warmer` 预制体
     - Display Prefab → `Display` 预制体

4. **创建货架容器:**
   - 创建空节点 → 命名为 `ShelfContainer`
   - 拖入 `BuildSystem` 的 Shelf Container 属性

5. **设置相机:**
   - 如果场景中有相机,拖入 Main Camera 属性

---

## 第八步:创建店铺场景脚本绑定

1. 选中场景的根节点或 Canvas 节点
2. 添加 `ShopScene` 组件
3. **绑定引用:**
   - Game Manager Node → 拖入 `Managers` 节点
   - Wallet Manager Node → 拖入 `Managers` 节点
   - Inventory Manager Node → 拖入 `Managers` 节点
   - Customer Container → 创建空节点 `CustomerContainer` 并拖入
   - Customer Prefab → 拖入 `Customer` 预制体

---

## 第九步:创建UI面板预制体

### 9.1 创建建造面板

1. 在场景中创建空节点 → 命名为 `BuildPanel`
2. 添加 `BuildPanel` 组件
3. **创建4个按钮** (子节点):
   - NormalShelfButton
   - FridgeButton
   - WarmerButton
   - DisplayButton
   - CloseButton

4. 绑定按钮引用到 `BuildPanel` 组件
5. 保存为预制体

### 9.2 创建其他面板

重复创建:
- `PurchasePanel` (进货面板)
- `CookingPanel` (烹饪面板)
- `SettingsPanel` (设置面板)

---

## 第十步:场景布局

### 10.1 创建背景

1. 在场景根节点下创建 Sprite → 命名为 `Background`
2. 设置大小: 1280 x 720
3. 设置层级: -1 (在最底层)
4. 设置颜色或背景图

### 10.2 创建店铺地面网格

1. 创建空节点 → 命名为 `ShopFloor`
2. 添加 TiledMap 或 Sprite 显示网格
3. 设置位置: (0, 0)

### 10.3 调整节点层级

确保层级顺序:
```
Canvas
├── Background
├── ShopFloor
├── ShelfContainer
├── CustomerContainer
├── TopUIBar
├── BottomMenuBar
└── Managers
```

---

## 第十一步:设置场景启动

### 11.1 设置构建设置

1. 打开 **项目 → 项目设置**
2. 在 **启动场景** 中选择 `ShopScene`

### 11.2 保存场景

1. **Ctrl+S** 或 **Cmd+S** 保存场景
2. 确保场景文件已保存在 `assets/scenes` 文件夹

---

## 第十二步:测试运行

### 12.1 运行测试

1. 点击顶部工具栏的 **运行按钮** (播放图标)
2. 或按 **Ctrl+P** (Windows) / **Cmd+P** (Mac)

### 12.2 查看控制台

1. 打开 **开发者工具** (Ctrl+Shift+I)
2. 查看 Console 标签页
3. 检查是否有错误信息

### 12.3 常见问题排查

**问题1: 报错 "Cannot read property of undefined"**
- 检查是否正确绑定了所有引用
- 确保管理器节点已创建并添加组件

**问题2: 顾客不生成**
- 检查 Customer Prefab 是否绑定
- 检查 CustomerContainer 是否创建

**问题3: UI不显示**
- 检查 Canvas 设置
- 检查节点位置是否在屏幕外
- 检查 UI 层级顺序

---

## 第十三步:添加美术资源

### 13.1 替换默认图片

1. 将美术资源导入到 `textures` 文件夹
2. 选中 Sprite 节点
3. 在属性检查器的 Sprite 组件中
4. 点击 "Sprite Frame" 右侧的圆圈图标
5. 选择对应的图片

### 13.2 设置九宫格 (可选)

如果按钮需要拉伸:
1. 选中图片资源
2. 在属性检查器中切换到 **九宫格** 模式
3. 设置边框区域

---

## 第十四步:添加音频

### 14.1 导入音频文件

1. 将 MP3/WAV 文件拖入 `audio/bgm` 和 `audio/sfx`
2. 等待导入完成

### 14.2 设置 AudioManager

1. 选中 `Managers/AudioManager` 节点
2. 在 AudioManager 组件中:
   - BGM Source: 添加 AudioSource 组件
   - SFX Source: 添加 AudioSource 组件

---

## 第十五步:创建后院场景

重复以上步骤创建 `BackyardScene`:
- 添加 `BackyardScene` 脚本
- 创建 `FarmSystem` 和 `FishingSystem` 节点
- 创建田圃和鱼塘的视觉效果

---

## 快速检查清单

运行前确保:
- [ ] 所有管理器组件已添加
- [ ] UI 组件已正确绑定
- [ ] 预制体引用已设置
- [ ] 场景已保存
- [ ] 启动场景已设置
- [ ] 没有报错信息

---

## 下一步

完成以上步骤后:
1. 运行游戏测试
2. 查看控制台输出
3. 根据需要调整数值
4. 添加更多美术资源
5. 优化游戏体验

需要我详细说明某个步骤吗?
