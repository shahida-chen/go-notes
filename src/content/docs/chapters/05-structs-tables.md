---
title: 第 5 章 struct 與資料表
description: 用 []struct 表示資料表的每一列。
---

## 資料表不要用陣列裝

把資料表的一列塞進陣列，會變成混合型別，只能用 `[]any`，讀的時候還要記位置：

```go
row := []any{1, "蘋果", 59, true}
fmt.Println(row[1]) // 蘋果，但 row[1] 是什麼意思？看不出來
```

## struct：給每一欄名字和型別

欄位固定時，用 struct 定義一列的形狀，再用 slice 裝很多列。這就像 JS 的「物件陣列」，但每個欄位都有型別：

```go
type Product struct {
	ID        int
	Name      string
	Price     int
	Available bool
}

products := []Product{
	{ID: 1, Name: "蘋果", Price: 59, Available: true},
	{ID: 2, Name: "香蕉", Price: 39, Available: false},
}
```

## 用 range 處理每一列

```go
for _, p := range products {
	fmt.Printf("%s：%d 元\n", p.Name, p.Price)
}
// 印出：
// 蘋果：59 元
// 香蕉：39 元
```

`p.Name` 一眼就知道意思，型別也由編譯器把關，這就是 struct 比 `[]any` 好維護的原因。

## 欄位不固定時

如果資料是外部來的、欄位事先不知道，可以先用 `[][]any` 或 `[]map[string]any` 接住，再轉成 struct 處理。
