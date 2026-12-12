---
title: 第 2 章 變數與型別
description: := 型別推斷與 Go 的基本型別。
---

## := 短變數宣告

在函式裡宣告新變數可以用 `:=`，Go 會看右邊的值自動推斷型別：

```go
age := 3          // int
price := 59.9     // float64
name := "奶茶"    // string
isOpen := true    // bool
```

`:=` 的工作是：「右邊是什麼型別，左邊就是什麼型別。」

## 基本型別

| 分類 | 型別 |
| --- | --- |
| 整數（有號整數） | `int`、`int8`、`int16`、`int32`、`int64` |
| 正整數（無號整數） | `uint`、`uint8`、`uint16`、`uint32`、`uint64` |
| 浮點數 | `float32`、`float64` |
| 字串 | `string` |
| 布林 | `bool` |
| 複數 | `complex64`、`complex128` |

幾個重點：

- Go 沒有單獨叫 `float` 的型別，小數預設是 `float64`。
- `byte` 是 `uint8` 的別名，`rune` 是 `int32` 的別名，代表一個 Unicode 字元。
- `float32` 約 7 位有效數字，`float64` 約 15 到 16 位，日常用 `float64` 就好。兩者都用 `%f` 印，沒有 `%f32` 這種寫法。
- `error` 是介面，不是一般的值型別，之後學錯誤處理會遇到。

用 `%T` 可以印出型別來確認：

```go
var a float32 = 59.9
b := 59.9
fmt.Printf("%T %T\n", a, b) // 印出：float32 float64
```
