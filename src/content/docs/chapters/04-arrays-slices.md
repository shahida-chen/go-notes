---
title: 第 4 章 陣列與切片
description: array 是固定長度，slice 才是日常主力。
---

## array：長度是型別的一部分

```go
fruits := [3]string{"蘋果", "香蕉", "橘子"}
fmt.Println(fruits[0])   // 印出：蘋果
fmt.Println(len(fruits)) // 印出：3
```

拆開看 `[3]string`：

- `[3]`：固定長度 3，不能增減
- `string`：每個元素都是字串

所以 `[3]string` 和 `[4]string` 是完全不同的型別。array 是複合型別，由「長度 + 元素型別」組成，所以不在基本型別清單裡。

### 為什麼還要寫 string？

`:=` 推斷的是左邊變數的型別，但右邊 `[3]string{...}` 是在建立這個值，必須寫明完整型別。Go 不會猜你要的是 `[3]string` 還是 `[]string`。

長度可以讓 Go 自己數，但元素型別還是要寫：

```go
fruits := [...]string{"蘋果", "香蕉", "橘子"} // 型別是 [3]string
```

## slice：日常主力

`[]string` 是 slice，長度可變，比較像 JS 的陣列：

```go
fruits := []string{"蘋果", "香蕉"}
fruits = append(fruits, "橘子")
fmt.Println(len(fruits)) // 印出：3
```

日常寫 Go 幾乎都用 slice，array 只用在長度真的固定的場合。

## 混合型別：[]any

同一個 slice 的元素型別必須一致。真的需要混放時可以用 `[]any`：

```go
row := []any{"蘋果", 123, true}
fmt.Println(row) // 印出：[蘋果 123 true]
```

但取出來的時候要做型別斷言才能用，而且失去編譯期檢查。結構已知時不要用 `any`，下一章的 struct 才是正解。
