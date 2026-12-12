---
title: 第 3 章 條件與迴圈
description: if 與 for，和 JavaScript 對照著看。
---

## if：沒有小括號

Go 的 `if` 和 JS 很像，差別在不用小括號、大括號不能省、條件必須是真正的 `bool`：

```go
score := 85
if score >= 60 {
	fmt.Println("及格")
} else {
	fmt.Println("不及格")
}
```

JS 會把 `0`、`""` 當成假，Go 不行。`if 1 { }` 在 Go 是編譯錯誤，要寫 `if x != 0 { }`。

## for：一種迴圈打天下

Go 只有 `for`，沒有 `while`。三種寫法：

```go
// 1. 經典三段式，和 JS 一樣，只是沒有小括號
for i := 1; i <= 3; i++ {
	fmt.Println(i) // 印出：1 2 3（各一行）
}

// 2. 只留條件，就是 JS 的 while
n := 3
for n > 0 {
	fmt.Println(n)
	n--
}

// 3. 無限迴圈，靠 break 跳出
for {
	break
}
```

## range：走訪集合

`for range` 類似 JS 的 `for...of`，用來走訪 slice、map 等集合：

```go
fruits := []string{"蘋果", "香蕉", "橘子"}
for i, f := range fruits {
	fmt.Printf("%d: %s\n", i, f)
}
// 印出：
// 0: 蘋果
// 1: 香蕉
// 2: 橘子
```

不需要索引時，用 `_` 把它丟掉：

```go
for _, f := range fruits {
	fmt.Println(f)
}
```
