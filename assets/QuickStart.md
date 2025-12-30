# 🚀 快速开始 - 5分钟搭建场景

## 准备工作

### 1. 打开 Cocos Creator
- 启动 Cocos Creator 3.8.8
- 打开你的项目 `Meow`

### 2. 检查文件夹结构
确保 `assets` 下有:
- `scripts/` (已创建)
- `scenes/` (空文件夹)
- `prefabs/` (空文件夹)
- `textures/` (空文件夹)

---

## 📋 快速搭建步骤

### 步骤1:创建场景 (30秒)

1. **右键** `scenes` 文件夹 → **创建 → Scene场景**
2. 命名为 `ShopScene`
3. 双击打开

### 步骤2:创建管理器 (1分钟)

1. **在层级管理器中:**
   - 右键根节点 → **创建空节点**
   - 命名为 `Managers`

2. **选中 `Managers` 节点,依次添加组件:**
   - 点击 **添加组件** → 搜索 `GameManager` → 添加
   - 添加 `WalletManager`
   - 添加 `InventoryManager`
   - 添加 `SaveManager`
   - 添加 `AudioManager`
   - 添加 `ObjectPool`
   - 添加 `GridManager`
     - 设置 Grid Width: 10
     - 设置 Grid Height: 10
     - 设置 Cell Size: 64

### 步骤3:创建基础UI (2分钟)

#### 3.1 创建 Canvas
- 右键场景 → **创建 → 2D对象 → Canvas**
- 设置设计分辨率: 1280 x 720

#### 3.2 创建顶部UI栏
1. 选中 Canvas → **创建空节点** → 命名 `TopUIBar`
2. 添加 `TopUIBar` 组件
3. 创建子节点:
   ```
   TopUIBar/
   ├── FishDriedLabel (Label)
   ├── ReputationLabel (Label)
   ├── LevelLabel (Label)
   ├── PauseButton (Button)
   └── SpeedButton (Button)
   ```

4. **绑定引用:**
   - 选中 `TopUIBar`
   - 在属性检查器中将子节点拖入对应位置

#### 3.3 创建底部菜单
1. 选中 Canvas → **创建空节点** → 命名 `BottomMenuBar`
2. 添加 `BottomMenuBar` 组件
3. 创建5个按钮子节点:
   ```
   BottomMenuBar/
   ├── BuildButton
   ├── PurchaseButton
   ├── HandbookButton
   ├── StaffButton
   └── BackyardButton
   ```
4. 绑定引用

### 步骤4:创建货架预制体 (1分钟)

1. **创建节点:**
   - 右键场景 → **创建 → 2D对象 → Sprite**
   - 命名 `NormalShelf`
   - 设置大小: 64 x 64

2. **添加组件:**
   - 添加 `ShelfController` 组件
   - 添加 `BoxCollider` 组件

3. **保存预制体:**
   - 拖拽 `NormalShelf` 到 `prefabs` 文件夹

4. 重复创建 `Fridge`, `Warmer`, `Display`

### 步骤5:创建顾客预制体 (30秒)

1. 创建 Sprite → 命名 `Customer` → 大小 64x64
2. 添加 `CustomerController` 组件
3. 添加 `BoxCollider` 组件
4. 保存为预制体

### 步骤6:绑定场景脚本 (30秒)

1. **选中 Canvas** → 添加 `ShopScene` 组件
2. **绑定引用:**
   - Game Manager Node → 拖入 `Managers`
   - Customer Prefab → 拖入 `Customer` 预制体
   - 创建 `CustomerContainer` 空节点并拖入

### 步骤7:设置启动场景 (10秒)

1. 菜单栏 → **项目 → 项目设置**
2. 启动场景 → 选择 `ShopScene`

---

## ▶️ 运行测试

1. 按 **Ctrl+P** 运行
2. 查看控制台输出
3. 检查是否显示:
   - ✅ "[GameManager] 场景加载"
   - ✅ "[TopUIBar] UI加载"
   - ✅ "[GridManager] 网格初始化完成"

---

## 🎨 添加美术资源 (可选)

### 快速替换图片:
1. 拖拽图片到 `textures/items` 文件夹
2. 选中 Sprite 节点
3. 在 Sprite 组件 → Sprite Frame → 选择图片

### 临时测试方案:
- 使用默认的白色方块
- 或使用不同颜色区分:
  - 普通货架: 棕色
  - 冷鲜柜: 蓝色
  - 保温柜: 红色
  - 展品柜: 粉色
  - 顾客: 橙色

---

## ⚠️ 常见错误

### 错误1: "Cannot find name 'GameManager'"
**解决:** 确保所有脚本文件都在 `assets/scripts` 文件夹中

### 错误2: "组件引用为空"
**解决:** 检查所有属性引用是否正确拖拽绑定

### 错误3: UI不显示
**解决:**
- 检查 Canvas 设置
- 检查节点位置是否在屏幕范围 (-640~640, -360~360)

---

## 📊 完成检查

运行前确认:
- [x] Managers 节点创建了7个组件
- [x] TopUIBar 绑定了5个子节点
- [x] BottomMenuBar 绑定了5个按钮
- [x] 创建了4个货架预制体
- [x] 创建了顾客预制体
- [x] Canvas 添加了 ShopScene 组件
- [x] 所有引用已绑定

---

## 🎯 下一步

场景搭建完成后:

1. **测试基础功能:**
   - 点击建造按钮
   - 点击倍速按钮
   - 点击暂停按钮

2. **添加交互逻辑:**
   - 打开建造面板
   - 放置货架
   - 顾客自动生成

3. **完善美术:**
   - 替换占位图片
   - 添加动画
   - 添加音效

---

## 💡 提示

- **快速测试:** 先用简单颜色方块,功能完成后再替换美术
- **分步调试:** 每完成一个功能就测试一次
- **查看控制台:** 所有系统都有日志输出,方便调试
- **保存频繁:** 每5分钟按 Ctrl+S 保存场景

---

## 📞 需要帮助?

查看详细教程: [CocosCreatorSetupGuide.md](./CocosCreatorSetupGuide.md)

查看项目文档: [README.md](./README.md)

查看游戏设计: [meow.md](./meow.md)
