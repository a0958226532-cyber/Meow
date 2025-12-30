# Cocos Creator 编译问题解决方案

## 遇到的错误

```
Error: Unable to resolve bare specifier '__unresolved_31'
```

## 解决步骤

### 1. 清理编译缓存

在 Cocos Creator 中:

1. **菜单栏 → 项目 → 项目设置**
2. 找到 **缓存** 选项
3. 点击 **清理缓存** 或 **删除 library 文件夹**

或者手动删除:
```bash
# 关闭 Cocos Creator
# 删除 library 文件夹
rm -rf library/
```

### 2. 重新编译

1. 重新打开 Cocos Creator
2. 等待自动编译完成
3. 查看控制台是否还有错误

### 3. 如果还有错误

#### 错误 A: "类型'X'上不存在属性'Y'"

**原因:** TypeScript 编译器缓存问题

**解决:**
1. 按 `Ctrl+Shift+P` 打开命令面板
2. 输入 "TypeScript: Restart TS Server"
3. 或重启 Cocos Creator

#### 错误 B: 模块解析错误

**检查:**
1. 确保所有文件导入路径正确
2. 文件夹大小写一致 (Data 不是 data)
3. 没有循环依赖

### 4. 验证修复

运行以下检查:

```bash
# 在项目根目录
cd assets/scripts

# 检查是否有语法错误
grep -r "from '../data/" . --include="*.ts"
# 应该返回空(说明已修复为大写Data)

# 检查是否有未导入的类
grep -r "ShelfController" BuildSystem.ts
# 应该找到 import 语句
```

### 5. 测试场景

创建一个最小测试场景:

1. **创建空场景** → TestScene
2. **添加一个节点** → 添加 GameManager 组件
3. **保存并运行**
4. **查看控制台输出**

## 常见编译错误

### 错误: Cannot find module

```typescript
// ❌ 错误
import { Something } from '../data/Something';

// ✅ 正确 (文件夹名大写)
import { Something } from '../Data/Something';
```

### 错误: Property does not exist

通常是因为:
- 编译器缓存问题 → 重启 TS Server
- 类型定义问题 → 检查 import
- 方法不是 public → 改为 public

### 错误: Bare specifier

这意味着有循环依赖或导入错误。

检查:
1. A → imports B
2. B → imports A (循环!)

解决: 提取共同依赖到 C 文件

## 当前项目状态

✅ 已修复:
- Interface 默认值问题
- includes() 兼容性问题
- 导入路径大小写问题
- BuildSystem 文件损坏

⚠️ 可能需要:
- 清理 Cocos Creator 缓存
- 重新编译项目
- 重启编辑器

## 推荐操作流程

1. **关闭 Cocos Creator**
2. **删除 library 文件夹**
3. **重新打开项目**
4. **等待编译完成**
5. **检查控制台**
6. **如果还有错误,查看具体信息并修复**

## 快速修复命令

```bash
# Windows PowerShell
cd C:\Users\Administrator\Desktop\Meow
Remove-Item -Recurse -Force library

# 重新打开 Cocos Creator
```

## 联系支持

如果问题仍然存在:

1. 查看 Cocos Creator 控制台的完整错误信息
2. 记录具体的错误文件和行号
3. 检查 tsconfig.json 配置
4. 尝试创建新的空项目对比

## 成功标志

当编译成功时,控制台会显示:
```
✓ Build completed in XXXms
```

没有红色错误信息!

---

**下一步:** 编译成功后,按照 `QuickStart.md` 创建场景和UI。
