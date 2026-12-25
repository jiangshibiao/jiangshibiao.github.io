---
categories: Dev
cover: https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/covers/Java-Review.jpg
date: 2021-08-22 16:20:20
description: 系统整理 Java 核心语法、面向对象、泛型反射、容器、I/O、并发编程、JDBC、函数式流、设计模式、构建工具以及 Java 17/21/25 LTS 现代特性。
tags: [Digest, Java, Lang]
title: Java 语法与现代特性
updated: 2026-12-16
---

本文整合了早年在浙江大学选修翁恺老师《Java 应用技术》时的课堂笔记，以及后来在华为云工作期间结合廖雪峰 [Java 教程](https://www.liaoxuefeng.com/wiki/1252599548343744) 整理的系统语法笔记，并顺手修正了旧稿里的几处技术疏漏、补齐了 **Java 17 / 21 / 25 LTS** 一路演化至今的现代语言与运行时特性。

## 概述与运行机制

Java 由 SUN 公司的 James Gosling 首创，原名 Oak，最初面向嵌入式设备，1995 年随互联网浪潮以 Java 之名发布，后随 SUN 并入 Oracle。Java 是一门静态强类型、自动内存管理的面向对象语言，相比 C++ 省去了裸指针、多继承、虚继承、运算符重载与宏模板，强制执行数组越界检查，所有对象均在运行期分配于堆（Heap）上。

Java 并不直接把源码编译为特定 CPU 的机器码，而是由 `javac` 编译为平台无关的**字节码（`*.class`）**，再交由各平台的 JVM（Java 虚拟机）加载并解释或 JIT 即时编译执行，以此达成“一次编写，到处运行”。运行期查找类文件依赖 `CLASSPATH`（Java 9 起额外引入模块化路径 `modulepath`）。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Java-Review/layer.png)

关于对象释放，早年教材常提到 GC 回收前会调用 `finalize()` 方法——需要注意，**`finalize()` 已自 Java 9 起弃用并在 Java 18（JEP 421）标记为待移除**，因其执行时机不可控且易引发资源泄漏与安全问题；现代 Java 释放非内存资源一律优先使用 `try-with-resources`（实现 `AutoCloseable`），底层兜底则用 `java.lang.ref.Cleaner`。

## 基础语法

Java 类型系统严格分为**基本类型**（`byte`、`short`、`int`、`long`、`float`、`double`、`char`、`boolean`）与**引用类型**（类、接口、数组，均可取 `null`）。其中 `==` 对基本类型比较数值，对引用类型比较**是否指向同一内存地址**；判断对象逻辑内容相等必须调用 `equals()`。局部变量使用前必须显式初始化（未用到则不报错），而类的成员变量未显式赋值时会按类型自动初始化为 `0`、`false` 或 `null`。

### 字符与字符串

`char` 占 2 字节，按 **UTF-16 编码单元**存储（可用 `\u4e2d` 表示“中”）。严格来说，BMP 基本平面内的字符占 1 个 `char`，而 Emoji 或生僻汉字等增补字符需要一对代理项（2 个 `char`、共 4 字节）表示，遍历真实 Unicode 码点时应使用 `codePoints()` 而非简单的 `charAt()`。

`String` 是不可变引用类型（Java 9 起底层改为紧凑 `byte[]` + 编码标识以省内存），字符串末尾没有 `\0`，长度由 `length()` 获取；改变变量值只是让引用指向了新的字符串对象。字符可直接用 `<`、`>` 比较，字符串排序则必须用 `compareTo()`（返回负、零、正数）。高频拼接字符串时，`StringBuilder` 非线程安全但性能最佳，`StringBuffer` 线程安全但有同步开销；文本字面量用 `+` 连接其他类型会自动调用 `String.valueOf()` 转字符串。Java 15 起还引入了**文本块（Text Blocks）** `"""..."""`，写多行 SQL / JSON 不再需要满屏转义换行符。

```java
s1.concat(s2);                                  // 连接字符串（或 s1 + s2）
s.charAt(idx);                                  // 按 UTF-16 单元定位字符
s.substring(stIndex, endIndex);                 // 左闭右开切片
String.format("value: %.2f %d", f, d);          // 格式化（Java 15+ 也可用 "...".formatted(f, d)）
String.valueOf(val);                            // 任意类型转 String；反之用 Integer.parseInt() / valueOf()
```

### 数组、控制流与 `final`

数组是定长引用类型。声明并初始化有 `new int[5]`、`int[] a = {1, 2, 3}` 和 `new int[]{1, 2, 3}` 三种合法写法；提供初始化列表时不能同时写维度长度（`new int[5]{1, 2, 3}` 编译报错），且简写 `{1, 2, 3}` 仅限声明同时初始化，不能拆成两行赋值。多维数组本质是“数组的数组”，各子数组长度可以不等，也可仅初始化首维 `int[][] arr = new int[5][]` 后逐行分配（未分配即访问第二维会抛出 `NullPointerException`）。遍历可用 `for-each`，但遍历基本类型数组时循环变量是拷贝、改它不影响原数组；遍历对象数组时修改对象内部字段会生效。

`final` 修饰基本类型时数值不可变（编译器会内联常量折叠），修饰引用类型时指向地址不可变（堆上对象内部状态仍可变），修饰方法时不可被子类覆写（`private` 方法隐式为 `final`，但 `private` 字段不是），修饰类时不可被继承。下面这段经典代码直观展示了编译期常量折叠对字符串常量池引用的影响：

```java
String a = "hello2";
final String b = "hello";
String d = "hello";
String c = b + 2;                 // 编译期直接折叠为常量 "hello2"
String e = d + 2;                 // 运行期拼接生成新对象
System.out.println(a == c);       // true
System.out.println(a == e);       // false
```

几个容易踩坑的控制流细节：三目运算符会触发数值类型提升，例如 `true ? 1 : 2.0` 输出 `1.0`；多层嵌套循环可在外层加标号 `outer: for (...)` 配合 `break outer` / `continue outer` 精准跳出。传统 `switch` 支持 `byte`、`short`、`char`、`int`、枚举以及 Java 7 起的 `String`（判等先比 `hashCode` 再 `equals`，故传统 `switch` 遇 `null` 抛 NPE）且默认穿透；Java 14 正式转正的 **Switch 表达式**用箭头 `->` 彻底消除穿透，并支持返回值与 `yield`：

```java
String fruit = "orange";
int opt = switch (fruit) {
    case "apple" -> 1;
    case "pear", "mango" -> 2;
    default -> {
        int code = fruit.hashCode();
        yield code;
    }
};
```

## 类、接口与面向对象

Java 类仅支持单继承，省略 `extends` 时默认继承 `java.lang.Object`（提供 `toString()`、`equals()`、`hashCode()`、`getClass()`、`clone()` 等基础方法，其中 `hashCode()` 默认按对象身份生成，重写 `equals()` 时必须同步重写 `hashCode()` 以遵守集合契约）。构造方法中可通过 `this(...)` 调用同类重载构造，或以 `super(...)` 调用父类构造（未写时默认插入无参 `super()`；Java 25 正式转正的 JEP 513 允许在 `super(...)` 之前放置合法的参数校验等前导语句）。类的完整初始化顺序为：**父类静态块 $\to$ 子类静态块 $\to$ 父类实例块与字段 $\to$ 父类构造方法 $\to$ 子类实例块与字段 $\to$ 子类构造方法**，其中静态块仅在类首次加载时执行一次。

向上转型（Upcasting）天然安全且是动态绑定多态的基础；向下转型（Downcasting）需先用 `instanceof` 检查避免 `ClassCastException`。方法**重载（Overload）** 在同类内同名异参，与返回类型无关；**重写（Override）** 要求子类签名完全一致，返回类型允许协变（返回父类声明返回类型的子类），建议始终加 `@Override` 让编译器校验。四类访问控制符覆盖范围如下（相比 C++ 多了包级私有 `default`）：

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Java-Review/class.png)

抽象类用 `abstract` 声明，不能实例化；接口（`interface`）描述纯行为契约，一个类可 `implements` 多个接口，接口之间用 `extends` 多继承。接口字段隐式为 `public static final`，抽象方法隐式为 `public abstract`；需要纠正很多老教材的过时说法：**Java 8 起接口不仅支持 `default` 默认方法，也完全支持 `static` 静态方法，Java 9 起还进一步支持 `private` 辅助方法**（用于复用抽取多个 `default` 方法的公共逻辑）。若类同时继承父类与实现接口出现同名默认方法，遵循“类优先于接口、子接口优先于父接口”原则。

定义在其他类或方法内部的类统称**嵌套类（Nested Class）**：非静态成员内部类隐式持有外部类引用（外界用 `new Outer().new Inner()` 创建，重名成员用 `Outer.this.member` 访问，且内外类可直接互访 `private` 成员）；静态嵌套类（`static class`）不依赖外部类实例，只能访问外部静态成员；局部内部类与匿名内部类在访问外部局部变量时，Java 8 起只需该变量为 **effectively final**（实际未再赋值），不必再手写 `final`。此外，`import static java.lang.Math.abs;` 可直接导入静态成员。

## 异常与日志

Java 异常继承体系以 `Throwable` 为根，分为 `Error` 与 `Exception` 两支。注意 **`Error` 不是“编译期错误”**，而是 JVM 运行期遭遇的严重系统故障（如 `OutOfMemoryError`、`StackOverflowError`、`NoClassDefFoundError`），应用程序通常无法恢复；`Exception` 则是程序可处理的异常，再细分为 **Unchecked Exception**（`RuntimeException` 及其子类，如 `NullPointerException`、`IllegalArgumentException`，编译器不强制捕获）与 **Checked Exception**（非 `RuntimeException`，如 `IOException`、`SQLException`，编译期强制 `try-catch` 或 `throws` 声明）。

`try-catch` 按书写顺序自上而下匹配，因此**子类异常必须写在父类异常前面**（否则父类会直接截胡，子类分支甚至无法通过编译）。`finally` 块无论是否抛出异常都会执行（即便 `catch` 中有 `return` 也会先执行 `finally`）；自定义异常通常建议继承 `RuntimeException` 减少调用链污染，包装重抛时务必把原异常 `e` 作为 cause 传入新异常构造器，以免丢失堆栈。子类覆写父类方法时，声明的受检异常只能是父类声明异常的相同类、子类或不抛，不能更宽泛。

```java
try (var reader = Files.newBufferedReader(path)) {     // try-with-resources 自动关闭资源
    process(reader);
} catch (IOException | NumberFormatException e) {      // Java 7+ multi-catch，子类在前
    log.error("处理失败", e);
} catch (Exception e) {                                // 兜底父类在后
    log.error("未知异常", e);
}
```

日志体系方面，JDK 内置 `java.util.logging`（JUL）功能偏弱，早期教程常介绍的 Apache Commons Logging（JCL）如今也基本退出主流。现代 Java 工程的标准组合是 **SLF4J 门面 + Logback（Spring Boot 默认）或 Log4j 2 实现**：代码只面向 `org.slf4j.Logger` 编程，支持 `{}` 占位符延迟拼串（避免日志关闭时白白拼接字符串），底层再按需通过 XML/YAML 配置滚动切割与异步输出。

```java
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class Main {
    private static final Logger log = LoggerFactory.getLogger(Main.class);
    public static void main(String[] args) {
        log.info("start process for user={}", "alice");
        try {
            // ...
        } catch (Exception e) {
            log.error("got exception!", e);
        }
    }
}
```

## 泛型与反射

### 泛型与类型擦除（Type Erasure）

Java 泛型是编译期语法糖：编译器完成类型检查后，会将类型参数 `T` 擦除为 `Object`（或上界类型）并自动插入强转字节码，JVM 运行期并不知道泛型实参。这种**擦拭法**带来几条经典限制：泛型参数不能是基本类型（只能用装箱类如 `Integer`）；`new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass()` 恒为 `true`；不能对参数化类型直接做 `instanceof Collection<String>`（只能写 `instanceof Collection<?>`）；不能直接 `new T()` 或 `new List<String>[10]`（实例化需传入 `Class<T>` 工厂）；泛型类内也不能定义擦除后与 `Object` 签名冲突的方法（如 `boolean equals(T t)`）。

泛型默认是**不变（Invariant）** 的——`Integer` 是 `Number` 的子类，但 `List<Integer>` **不是** `List<Number>` 的子类。为了让方法灵活接受不同泛型实参，Java 引入了通配符与 **PECS（Producer Extends, Consumer Super）** 原则：

- 上界通配符 `List<? extends T>` 表示“生产者”，可安全从中读取 `T`，但不能往里写入除 `null` 外的元素；
- 下界通配符 `List<? super T>` 表示“消费者”，可安全往里写入 `T`（及其子类），但读出时只能视为 `Object`；
- 无界通配符 `List<?>` 是所有 `List<T>` 的超类型，只读 `Object`、只写 `null`；
- 声明泛型方法 `<T extends Number>` 时，上界覆盖 `Number` 及其整个继承链，用于在参数与返回值间建立类型关联。

标准库 `Collections.copy` 正是 PECS 的教科书范例：

```java
public static <T> void copy(List<? super T> dest, List<? extends T> src) {
    for (int i = 0; i < src.size(); i++) {
        dest.set(i, src.get(i));
    }
}
```

虽然运行期泛型实例会被擦除，但若一个具体子类继承了明确参数化的父类（如 `class IntPair extends Pair<Integer> {}`），其字节码签名仍保留父类泛型实参，可通过 `IntPair.class.getGenericSuperclass()` 强转为 `ParameterizedType` 后调用 `getActualTypeArguments()` 在运行期提取出 `Integer.class`（Gson/Jackson 的 `TypeToken` / `TypeReference` 即借此原理）。

### 反射与动态代理

JVM 为每个加载的类维护唯一的 `Class` 元数据对象，可通过 `类名.class`、`对象.getClass()` 或 `Class.forName("全限定名")` 获取（同一类加载器下可用 `==` 精确判同类）。借助 `Class` 可动态读写字段（`getField` 含父类公有字段，`getDeclaredField` 仅本类含私有字段）、调用方法（`getMethod` + `invoke`，静态方法首参传 `null`）与调用构造器（`getConstructor().newInstance()`）；访问非公有成员需 `setAccessible(true)`（注意 Java 17+ 强封装下跨模块反射 JDK 内部类需显式加 `--add-opens`）。

反射还支撑了 JDK **动态代理（Dynamic Proxy）**，可在运行期无须手写实现类直接为任意接口生成代理对象（Spring AOP、MyBatis Mapper 接口的底层基石之一）：

```java
InvocationHandler handler = (proxy, method, callArgs) -> {
    if ("morning".equals(method.getName())) {
        System.out.println("Good morning, " + callArgs[0]);
    }
    return null;
};
Hello hello = (Hello) Proxy.newProxyInstance(
    Hello.class.getClassLoader(),
    new Class<?>[] { Hello.class },
    handler
);
hello.morning("Bob");
```

## 容器（Collections）

翁恺老师在课上曾吐槽把 `Collection` 翻成“集合”容易和 `Set` 混淆，称其为“容器”更为贴切。Java 容器位于 `java.util`，主体分为 `Collection`（含 `List`、`Set`、`Queue` / `Deque`）和 `Map` 两大体系，均只存放对象引用，统一通过 `Iterator` 与 `for-each` 遍历（遍历期间直接修改原容器会触发 fail-fast 抛出 `ConcurrentModificationException`，删除元素须用 `Iterator.remove()` 或 `removeIf()`）。

![](https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/posts/Java-Review/collection.png)

`List` 是有序列表，常用实现为基于动态数组的 `ArrayList`（随机访问 $O(1)$，尾插均摊 $O(1)$）与双向链表 `LinkedList`；`contains()` 与 `indexOf()` 依赖 `equals()`。`List.of(1, 2, 5)`（Java 9+）可快速创建不可变列表且拒绝 `null` 元素，转数组推荐 `list.toArray(Integer[]::new)`。需要纠正旧笔记中一处常见笔误：`Queue` 与 `List` 是平级接口而非子接口；`Stack` 继承自古老的同步类 `Vector`（设计缺陷较多），官方建议一律用 **`Deque<String> stack = new ArrayDeque<>()`**（而非 `ArrayList`）替代栈，并使用 `push()` / `pop()` / `peek()` / `isEmpty()`。

`Map<K, V>` 维护键值对映射：`HashMap` 基于数组 + 链表/红黑树（Java 8 起单桶链表长 $\ge 8$ 且表长 $\ge 64$ 时树化防哈希碰撞退化），依赖 key 正确实现 `hashCode()` 与 `equals()`；key 为枚举时优先用紧凑数组实现的 `EnumMap`；`TreeMap` 实现 `SortedMap` 保持键有序，要求 key 实现 `Comparable` 或构造时传入 `Comparator`；`Properties` 专用于 `.properties` 配置文件的 `load()` / `store()`。`Set` 是不重复元素容器，`HashSet` / `TreeSet` 分别基于 `HashMap` / `TreeMap` 封装。

**Java 21 新增的 `SequencedCollection` / `SequencedMap`（JEP 431）** 补齐了长期缺失的统一首尾操作接口——如今 `List`、`Deque`、`LinkedHashSet`、`SortedSet` 等有序容器都统一提供了 `getFirst()`、`getLast()`、`addFirst()`、`addLast()` 与零拷贝逆序视图 `reversed()`，告别过去 `list.get(list.size() - 1)` 这类繁琐写法。

## I/O 流与序列化

Java 经典 I/O（`java.io`）采用典型的**装饰器模式**分层封装，按数据单元严格分为两套体系：面向字节的 **`InputStream` / `OutputStream`**（适合二进制文件、图片、网络包，常见子类 `FileInputStream`、`BufferedInputStream`、`DataInputStream`、`PrintStream`——注意 `PrintStream` 不抛 `IOException` 而是置内部错误标志供 `checkError()` 查询）和面向字符的 **`Reader` / `Writer`**（适合文本编码读写，如 `FileReader`、`BufferedReader`，注意 `Scanner` 中 `next()` 按空白分词而 `nextLine()` 读整行并丢弃换行符）。

现代 Java 文件读写通常不再层层嵌套 `new BufferedReader(new InputStreamReader(new FileInputStream(...)))`，而是优先使用 **NIO.2（`java.nio.file.Files` / `Path`）**：例如 `Files.readString(path)`、`Files.writeString(path, text)`、`Files.lines(path)`（惰性流逐行处理大文件），底层由操作系统通道与 UTF-8 默认字符集（Java 18 JEP 400 起默认统一 UTF-8）直接支撑。

Java 原生序列化需类实现标记接口 `Serializable`，通过 `ObjectInputStream` / `ObjectOutputStream` 读写（可定义 `writeObject` / `readObject` 定制）。不过由于原生反序列化存在严重的版本兼容与安全漏洞（反序列化 Gadget 攻击链），现代分布式系统已基本弃用原生序列化，改用 **JSON（Jackson）**、**Protobuf** 或 **Avro**。

## 并发编程与锁

### 传统线程与 JUC 并发包

Java 线程通过继承 `Thread` 或传入 `Runnable` / `Callable` 启动（调用 `start()` 而非直接调 `run()`），生命周期包含 `NEW`、`RUNNABLE`、`BLOCKED`、`WAITING`、`TIMED_WAITING`、`TERMINATED` 六态。线程协作常用 `join()` 等待目标结束、`interrupt()` 发出协作中断信号（处于等待态时会抛出 `InterruptedException`，严禁吞掉中断状态）或用 `volatile boolean` 标志位退出；守护线程 `setDaemon(true)` 会在所有非守护线程退出时自动随 JVM 结束，而古老的 `stop()` 因会破坏锁一致性已被彻底废弃（Java 20 起调用直接抛 `UnsupportedOperationException`）。

关于 `ThreadLocal` 需要修正一个常见误解：它**并非**维护一张全局的 `Map<Thread, Object>`，而是**每个 `Thread` 实例内部各自持有一张 `ThreadLocalMap`**，以 `ThreadLocal` 实例的弱引用为键。如果在线程池中复用线程却忘记在 `finally` 中调用 `remove()`，会导致对应 value 长期无法回收引发内存泄漏。

互斥同步方面，`synchronized` 是 JVM 原生可重入监视器锁，配合 `wait()` / `notifyAll()` 做条件等待（必须在持锁区内调用）；`java.util.concurrent.locks` 则提供更灵活的显式锁：

- `ReentrantLock` 支持 `tryLock(timeout)` 防死锁、可中断取锁、公平锁选项，并可绑定多个独立的 `Condition`（`await` / `signalAll`）；
- `ReentrantReadWriteLock` 读写分离，允许并发读、互斥写；
- Java 8 引入的 `StampedLock` 进一步支持**乐观读（`tryOptimisticRead` + `validate`）**，读多写少时几乎无锁开销（注意它不可重入）。

JUC 并发容器通过精细分段、CAS 或写时复制大幅提升吞吐——需要修正旧文偏见：**`ConcurrentHashMap` 在 Java 8 后采用 CAS + 单桶头节点 `synchronized` 锁，读操作完全无锁**，高并发下性能极佳，远非“性能低很多”。

| 接口 | 非线程安全 | JUC 线程安全实现 | 核心机制 |
| :--- | :--- | :--- | :--- |
| `List` | `ArrayList` | `CopyOnWriteArrayList` | 写时复制，极适合读多写少 |
| `Map` | `HashMap` | `ConcurrentHashMap` | CAS + 桶级细粒度锁，无锁读 |
| `Set` | `HashSet` / `TreeSet` | `CopyOnWriteArraySet` / `ConcurrentSkipListSet` | 写时复制 / 跳表有序并发 |
| `Queue` | `ArrayDeque` / `LinkedList` | `ArrayBlockingQueue` / `LinkedBlockingQueue` | 有界/无界阻塞队列 |
| `Deque` | `ArrayDeque` / `LinkedList` | `LinkedBlockingDeque` | 双端阻塞队列 |

`java.util.concurrent.atomic` 下的 `AtomicInteger`、`AtomicReference`、`LongAdder` 等通过**无锁 CAS**（Compare-And-Swap）实现原子更新。线程池由 `ExecutorService` 管理，需注意 `Executors.newCachedThreadPool()` **没有线程数上限**（可达 `Integer.MAX_VALUE`）、`newFixedThreadPool()` 的任务队列默认无界，生产环境推荐直接构造 `ThreadPoolExecutor` 显式指定核心/最大线程数、有界队列与拒绝策略。定时调度用 `ScheduledExecutorService`；异步编排则优先用 Java 8 的 `CompletableFuture` 实现非阻塞回调与多任务组合（`thenApply`、`thenCompose`、`allOf`），而非阻塞式 `Future.get()`。

### 现代 Java 并发革命：虚拟线程与 `ScopedValue`

过去十年 Java 并发领域最大的变革来自 **Project Loom**：

- **虚拟线程（Virtual Threads，Java 21 GA）**：由 JVM 自身调度、按需挂载到少量操作系统载体线程（Carrier Threads）上的超轻量级线程，创建数百万个虚拟线程也毫无压力。当虚拟线程遇到网络/文件阻塞 I/O 时，JVM 会自动将其栈帧卸载到堆上并立刻切换载体线程执行其他任务，开发者得以用最直白的同步阻塞代码写出媲美异步响应式框架的高并发吞吐。更关键的是，**Java 24/25（JEP 491）彻底解决了 `synchronized` 块“钉住（Pinning）”载体线程的痛点**，存量老代码无需把 `synchronized` 全改写成 `ReentrantLock` 即可安心跑在虚拟线程上。创建只需 `Executors.newVirtualThreadPerTaskExecutor()`（虚拟线程切勿池化，随用随建即可）。
- **作用域值（`ScopedValue`，Java 25 LTS 转正，JEP 506）**：专为虚拟线程时代设计的 `ThreadLocal` 现代替代品。它不可变、严格限定在词法动态作用域 `ScopedValue.where(USER, u).run(...)` 内生效、退出作用域自动销毁，杜绝内存泄漏且可零拷贝安全继承给结构化并发子任务。

## 注解与 JDBC

### 注解（Annotation）

注解是附着在类、方法、字段或参数上的结构化元数据。常见内置注解有 `@Override`、`@Deprecated`、`@SuppressWarnings`；定义自定义注解用 `@interface`，并由元注解控制生效位置（`@Target`）、生命周期（`@Retention`，分为 `SOURCE`、`CLASS` 默认、`RUNTIME` 运行期反射可读）、可重复性（`@Repeatable`）与类继承传递（`@Inherited`）。建议将最核心参数命名为 `value()` 以便使用时省略参数名：

```java
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface Report {
    int type() default 0;
    String level() default "info";
    String value() default "";
}

@Report(value = "my_val", type = 2, level = "warn")
public class Demo {}
```

### JDBC 与事务隔离

JDBC 是 Java 访问关系型数据库的统一 SPI 标准，各厂商通过驱动 jar 包实现（现代 MySQL 驱动坐标已更新为 `com.mysql:mysql-connector-j`，取代早年老旧的 `mysql-connector-java 5.1`）。生产环境通常搭配连接池（如 **HikariCP**）复用昂贵的数据库连接，避免每次 `DriverManager.getConnection()` 现连现断。

执行 SQL 时应一律使用 **`PreparedStatement`** 参数占位符 `?` 防止 SQL 注入（查用 `executeQuery()`，增删改用 `executeUpdate()`，获取自增主键传 `Statement.RETURN_GENERATED_KEYS`），并配合 `try-with-resources` 自动释放 `Connection`、`PreparedStatement` 与 `ResultSet`。JDBC 连接默认处于**自动提交（`autoCommit = true`）** 模式，开启显式多语句事务需调用 `conn.setAutoCommit(false)`，成功 `commit()`、异常 `rollback()`；隔离级别通过 `setTransactionIsolation(...)` 设定：

| 隔离级别 | 可能出现的并发现象 | 说明 |
| :--- | :--- | :--- |
| `READ_UNCOMMITTED` | 脏读（Dirty Read） | 允许读到其他未提交事务修改的数据 |
| `READ_COMMITTED` | 不可重复读（Non-Repeatable Read） | 同事务两次读取同一行，因他事务提交导致值变化 |
| `REPEATABLE_READ` | 幻读（Phantom Read） | 范围查询中他事务插入/删除行导致结果集条数变化（InnoDB 通过 MVCC + Next-Key Lock 基本避免） |
| `SERIALIZABLE` | 无 | 严格串行化执行，并发度最低 |

## 函数式编程与 Stream API

Java 8 引入的 **Lambda 表达式**用于简化仅含单一抽象方法的**函数式接口**（如 `Runnable`、`Comparator`、`Function`、`Predicate`、`Consumer`、`Supplier`）实例化，编译器可根据上下文自动推断参数与返回类型，也可进一步简写为方法引用（`String::trim`、`Integer[]::new`）。

配套的 **Stream API**（含避免装箱开销的 `IntStream`、`LongStream`、`DoubleStream`）支持声明式惰性管道处理：中间操作（`map`、`filter`、`flatMap`、`distinct`、`sorted`、`limit`、`skip`）不会立刻计算，直到触发终端操作（`forEach`、`reduce`、`count`、`toList()`、`collect(Collectors.groupingBy(...))`、`toArray(...)`）才一次性求值。注意 Java 16 起 `stream.toList()` 可直接产出不可变列表，比旧写法 `collect(Collectors.toList())` 简洁得多；而 **Java 24/25 LTS 正式转正的 Stream Gatherers（`Stream.gather()`，JEP 485）** 更是补齐了自定义有状态中间操作的短板——内置 `Gatherers.windowFixed(3)`、`windowSliding(3)`、`scan(...)`、`mapConcurrent(...)`，做分批、滑动窗口或虚拟线程并发映射只需一行链式调用。

```java
List<List<Integer>> windows = Stream.of(1, 2, 3, 4, 5)
    .gather(Gatherers.windowSliding(3))
    .toList(); // [[1, 2, 3], [2, 3, 4], [3, 4, 5]]
```

## 现代 Java 特性速览（Java 11 – 25 LTS）

Java 自 2017 年起切换为每半年一次发布、每两年一次 LTS 的敏捷节奏（**Java 11 → 17 → 21 → 25 LTS**），早年“冗长啰嗦”的刻板印象已经彻底改观。除了前面提到的 Switch 表达式、Text Blocks、Sequenced Collections、Stream Gatherers、虚拟线程与 `ScopedValue`，以下几项现代特性在日常工程中最具存在感：

- **局部变量类型推断 `var`（Java 10）**：编译期强类型推断，消除左侧重复泛型声明（如 `var map = new HashMap<String, List<User>>();`）。
- **Record 不可变数据类（Java 16）**：一行 `record Point(int x, int y) {}` 自动生成全参构造、访问器、`equals`、`hashCode` 与 `toString`，彻底消灭 DTO / VO 样板代码。
- **Sealed Classes 密封类（Java 17）**：用 `sealed interface Shape permits Circle, Rect {}` 精确限定允许继承的子类集合，让编译器能够做穷尽性检查。
- **模式匹配全家桶（Java 16 – 22）**：从 `if (obj instanceof String s)` 省去强转，进化到 Java 21 的 **Record 解构与 `switch` 类型模式匹配**（配合密封类无需 `default`），再到 Java 22 的未命名变量 `_`（忽略不需要的异常或解构字段），让 Java 具备了近似 Rust / Scala 的代数数据类型（ADT）表达力：

```java
sealed interface Shape permits Circle, Rect {}
record Circle(double r) implements Shape {}
record Rect(double w, double h) implements Shape {}

static double area(Shape s) {
    return switch (s) {
        case Circle(var r)        -> Math.PI * r * r;
        case Rect(var w, var h)   -> w * h;
    };
}
```

- **Foreign Function & Memory API（Java 22 GA，Project Panama）**：纯 Java 安全高效地操作堆外内存与调用 C/Rust 原生库，全面取代危险繁琐的 JNI 与 `sun.misc.Unsafe`。
- **JVM 运行时与 GC 演进**：G1 成为默认通用收集器；**分代 ZGC（Java 21 引入、Java 23–25 成为 ZGC 唯一模式）** 将超大堆停顿稳定在亚毫秒级；Java 25 正式引入**紧凑对象头（Compact Object Headers，JEP 519）** 将对象头从 96/128 位压至 64 位显著省内存；AOT 类加载缓存（Project Leyden）与 GraalVM Native Image 则大幅压低了云原生微服务的冷启动时间。

## 常见设计模式速览

翁恺老师在《Java 应用技术》里非常强调设计模式与 Java API 的对应关系（例如 I/O 流对应装饰器、`Iterator` 对应迭代器、Spring 广泛使用工厂与代理）。经典 GoF 23 种模式按职责分为三类：

**创建型模式**关注对象创建与使用解耦。**工厂方法**（含静态工厂如 `List.of`）把实例化封装在接口后，客户端只面向抽象；**抽象工厂**用于成套创建相互关联的一族产品（例如按供应商切换整套 Markdown 转 HTML/Word 引擎）；**生成器（Builder）** 分步组装复杂可选参数对象；**原型（Prototype）** 通过克隆既有对象生成副本；**单例（Singleton）** 保证进程内唯一实例（Java 中最简洁且防反射/序列化破坏的写法是单元素 `enum`）。

**结构型模式**偏重通过组合而非继承获得灵活结构。**适配器（Adapter）** 桥接两套不兼容接口；**桥接（Bridge）** 把两个正交变化维度拆成组合（如汽车品牌持有 `Engine` 抽象引用，避免 $M \times N$ 类爆炸）；**组合（Composite）** 以树形接口统一处理叶子与容器；**装饰器（Decorator）** 在运行期动态叠加能力（Java I/O 缓冲流）；**门面（Facade）** 为复杂子系统暴露简洁统一入口；**享元（Flyweight）** 复用不可变对象省内存（如 `Integer.valueOf` 缓存 $-128 \sim 127$）；**代理（Proxy）** 通过中介对象控制访问并增强逻辑（JDK 动态代理与 Spring AOP）。

**行为型模式**负责对象间职责划分与协作。**责任链（Chain of Responsibility）** 串联多个处理器依次处理请求（Web 过滤器/拦截器）；**命令（Command）** 将请求封装为带 `execute` / `undo` 的对象解耦调用与执行；**解释器（Interpreter）** 为特定文法构建 AST 解释执行；**迭代器（Iterator）** 屏蔽底层容器结构提供统一遍历；**中介者（Mediator）** 把网状多方交互收拢为星型通信；**备忘录（Memento）** 捕获并恢复内部状态；**观察者（Observer / Pub-Sub）** 解耦事件发布者与订阅者；**策略（Strategy）** 将可替换算法抽为参数传入（`Comparator` / Lambda 极大简化了策略模式）；**模板方法（Template Method）** 在父类固定流程骨架、把变化步骤留给子类实现；**访问者（Visitor）** 把操作与稳定数据结构分离，借助双重分派在不改数据结构前提下扩展新操作（现代 Java 中，密封类 + `switch` 模式匹配在很多场景下已能更优雅地替代访问者模式）。

## 构建工具（Maven 与 Gradle）

Apache Maven 是 Java 生态最普及的标准化项目管理与构建工具，遵循“约定优于配置”：默认将业务源码放在 `src/main/java`、资源放在 `src/main/resources`、测试放在 `src/test/java`、产物输出到 `target/`，全部依赖与插件集中在 `pom.xml` 中管理，并以 `groupId + artifactId + version`（GAV 坐标）唯一标识构件。

依赖通过 `<scope>` 控制生效阶段：`compile`（默认，编译测试运行全周期）、`test`（仅测试，如 JUnit）、`runtime`（仅运行期，如数据库驱动）、`provided`（编译需要但运行期由 JDK 或容器提供，如 Servlet API）。Maven 内置标准生命周期由一系列**阶段（phase）** 串联（`clean`、`validate`、`compile`、`test`、`package`、`verify`、`install`、`deploy`），执行 `mvn clean package` 会清理并顺序跑至打包阶段；具体工作交由插件目标（`plugin:goal`）完成，现代常用插件包括 `maven-shade-plugin` / `spring-boot-maven-plugin`（打可执行 Fat JAR）、**JaCoCo**（测试覆盖率，取代早年归档的 Cobertura）与 **SpotBugs**（静态缺陷检查，取代早年归档的 FindBugs）。大型项目可拆为多模块由父 `pom.xml` 统一聚合管理，并配合 Maven Wrapper（`mvnw`）锁定团队构建版本。除 Maven 外，**Gradle**（基于 Kotlin/Groovy DSL 与增量构建缓存）在 Android、Spring 生态与大型单体仓中也已被广泛采用。

## 附录：Swing 与桌面 GUI 速记（课程笔记留存）

这部分整理自早年《Java 应用技术》的课堂重点。如今 Java 桌面开发多转向 JavaFX 或跨端 Web/Electron，但在教学、工具插件（如 IntelliJ IDEA 自身 UI）中仍可见到纯 Java 实现的 **Swing（`javax.swing.*`）** 体系。

Swing 组件分层嵌套在容器中：顶层容器包括主窗体 `JFrame`（添加组件走 `getContentPane()`，常用 `setDefaultCloseOperation` / `setLayout` / `setJMenuBar`）与对话框 `JDialog`（早年浏览器插件 `JApplet` 已被时代淘汰）；中间容器常用普通面板 `JPanel`、滚动面板 `JScrollPane`、选项卡 `JTabbedPane` 与工具栏 `JToolBar`；自定义绘图则覆写 `paintComponent(Graphics g)` 调用 `drawString`、`drawLine`、`drawRect`、`fillRect`、`drawOval`、`drawPolygon` 等（左上角为原点 `(0, 0)`）。

每个容器均由 **布局管理器（LayoutManager）** 控制排版：`BorderLayout`（`JFrame` 默认，分东西南北中五区自动填充）、`FlowLayout`（`JPanel` 默认，按组件首选尺寸从左到右流式换行）、`CardLayout`（多卡片叠放按名切换）、`GridLayout`（等宽等高网格平分）、`GridBagLayout`（支持跨行跨列的最灵活网格布局）与 `BoxLayout`（按水平/垂直单轴排列且易嵌套）。交互则遵循**事件监听（观察者模式）**：事件源（如 `JButton`、`JTextField`）触发 `ActionEvent` / `FocusEvent` 等事件对象，交由通过 `addActionListener` / `addFocusListener` 注册的监听器（现代直接写 Lambda）异步响应。
