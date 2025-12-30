# 喵喵杂货店:店长请上任 - 开发文档

## 项目概述

一个猫咪主题的模拟经营游戏,玩家扮演一只接手破旧小卖部的猫咪,通过种田、钓鱼、烹饪等方式自产自销,最终建立商业帝国。

**技术栈:** Cocos Creator 3.8.8 + TypeScript

---

## 项目结构

```
assets/
├── scenes/              # 场景文件
│   ├── ShopScene       # 店铺主场景
│   └── BackyardScene   # 后院场景
├── scripts/
│   ├── data/          # 数据定义
│   │   ├── GameEnums.ts          # 枚举定义
│   │   ├── GameConstants.ts      # 常量配置
│   │   ├── ItemData.ts           # 物品数据模型
│   │   ├── CustomerData.ts       # 顾客数据模型
│   │   ├── ShelfData.ts          # 货架数据模型
│   │   ├── PlantData.ts          # 种植数据模型
│   │   └── ItemConfig.ts         # 物品配置表
│   ├── managers/      # 管理器
│   │   ├── GameManager.ts        # 游戏核心管理器
│   │   ├── WalletManager.ts      # 钱包管理器
│   │   ├── InventoryManager.ts   # 库存管理器
│   │   └── SaveManager.ts        # 存档管理器
│   ├── game/          # 游戏逻辑
│   │   ├── ShopScene.ts          # 店铺场景脚本
│   │   ├── BackyardScene.ts      # 后院场景脚本
│   │   ├── GridManager.ts        # 网格管理器
│   │   ├── ShelfController.ts    # 货架控制器
│   │   ├── BuildSystem.ts        # 建造系统
│   │   ├── CustomerController.ts # 顾客控制器
│   │   ├── PurchaseSystem.ts     # 进货系统
│   │   ├── FarmSystem.ts         # 种植系统
│   │   ├── PlantController.ts    # 作物控制器
│   │   ├── FishingSystem.ts      # 钓鱼系统
│   │   ├── FishingMiniGame.ts    # 钓鱼QTE
│   │   └── CookingSystem.ts      # 烹饪系统
│   ├── ui/            # UI组件
│   │   ├── TopUIBar.ts           # 顶部UI栏
│   │   ├── BottomMenuBar.ts      # 底部菜单栏
│   │   ├── BuildPanel.ts         # 建造面板
│   │   ├── PurchasePanel.ts      # 进货面板
│   │   ├── CookingPanel.ts       # 烹饪面板
│   │   └── SettingsPanel.ts      # 设置面板
│   └── utils/         # 工具类
│       ├── PathFinder.ts         # A*寻路算法
│       ├── SceneManager.ts       # 场景管理器
│       ├── ObjectPool.ts         # 对象池
│       └── AudioManager.ts       # 音频管理器
├── prefabs/         # 预制体
├── textures/        # 图片资源
└── audio/           # 音频资源
```

---

## 核心系统详解

### 1. 经济系统
- **货币类型:**
  - 小鱼干 (基础货币)
  - 猫薄荷勋章 (高级货币)

- **利润策略:**
  - 批发进货利润率: 20%
  - 自种利润率: 50%
  - 烹饪价值加成: 1.5倍

### 2. 店铺经营系统
- **网格建造:** 10x10 网格,自由摆放货架
- **货架类型:**
  - 普通货架 (100小鱼干)
  - 冷鲜柜 (200小鱼干)
  - 保温柜 (250小鱼干)
  - 展品柜 (300小鱼干)

- **顾客AI:**
  - A* 寻路算法
  - 4种顾客类型(流浪猫、主妇猫、富二代猫、博主猫)
  - 耐心值系统
  - 购物清单自动生成

### 3. 种植系统
- **作物种类:**
  - 萝卜 (30秒成熟)
  - 小麦 (45秒成熟)
  - 玉米 (40秒成熟)
  - 玫瑰 (60秒成熟)
  - 猫薄荷 (50秒成熟)

- **种植流程:** 播种 → 浇水 → 生长 → 收获

### 4. 钓鱼系统
- **鱼类:**
  - 鲫鱼 (普通,60%概率)
  - 三文鱼 (高级,30%概率)
  - 锦鲤 (稀有,10%概率)

- **QTE小游戏:** 力度条判定

### 5. 烹饪系统
- **食谱:**
  - 三明治 (小麦x2 + 蔬菜x1)
  - 仰望星空派 (小麦x3 + 三文鱼x1)

- **并行烹饪:** 最多同时烹饪2个

### 6. 升级系统
| 等级 | 名称 | 货架上限 | 升级条件 |
|------|------|----------|----------|
| Lv.1 | 路边摊 | 2 | 免费 |
| Lv.2 | 小卖部 | 5 | 500小鱼干 |
| Lv.3 | 便利店 | 10 | 2000小鱼干 + 100声望 |
| Lv.4 | 超市 | 20 | 10000小鱼干 + 500声望 |

---

## 游戏循环

```
获取原材料 ──→ 加工/上架 ──→ 销售变现 ──→ 扩张升级
     ↓              ↓            ↓            ↓
  种田/钓鱼      烹饪/摆放    顾客购买    解锁新内容
  低成本         成品加成     赚取声望    自动化设施
```

---

## 关键特性

### 技术亮点
- ✅ 单例管理器模式
- ✅ 对象池优化内存
- ✅ A* 寻路算法
- ✅ 数据持久化系统
- ✅ 事件驱动架构
- ✅ 状态机AI

### 设计亮点
- ✅ 季节性价格浮动
- ✅ 物品腐烂系统
- ✅ 顾客耐心值机制
- ✅ 自产自销经济循环
- ✅ 多场景切换

---

## 开发进度

### ✅ 已完成
- [x] 项目结构搭建
- [x] 数据模型定义
- [x] 核心管理器
- [x] 主场景和UI
- [x] 货架系统
- [x] 顾客AI和寻路
- [x] 进货系统
- [x] 种植系统
- [x] 钓鱼系统
- [x] 烹饪系统
- [x] 存档系统
- [x] 音频系统
- [x] 对象池优化

### 🎨 待添加美术资源
- [ ] 角色精灵图
- [ ] UI切图
- [ ] 场景背景
- [ ] 动画资源
- [ ] 音效和BGM

### 🎮 待完善功能
- [ ] 顾客图鉴系统
- [ ] 员工雇佣系统
- [ ] 成就系统
- [ ] 每日任务
- [ ] 多语言支持

---

## 如何开始

### 在 Cocos Creator 中:
1. 打开项目
2. 在层级管理器创建管理器节点:
   - GameManager (添加 GameManager 组件)
   - WalletManager (添加 WalletManager 组件)
   - InventoryManager (添加 InventoryManager 组件)
   - SaveManager (添加 SaveManager 组件)
   - AudioManager (添加 AudioManager 组件)
   - ObjectPool (添加 ObjectPool 组件)

3. 创建场景:
   - ShopScene (店铺场景)
   - BackyardScene (后院场景)

4. 创建UI预制体并绑定脚本

### 调试模式:
- 打开 Cocos Creator 控制台查看日志
- 使用开发者工具检查变量
- 修改常量配置调整游戏平衡

---

## 平台适配

- ✅ Web (H5)
- ✅ 微信小游戏
- ✅ Android

---

## 联系方式

- 游戏设计文档: assets/meow.md
- 版本: 1.0.0
- Cocos Creator: 3.8.8+

---

## 许可证

本项目仅供学习交流使用。
