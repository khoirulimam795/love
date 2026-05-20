package main

import (
	"fmt"
	"math/rand"
	"time"
)

var randomizer = rand.New(rand.NewSource(time.Now().Unix()))

func main() {
	// var randomValue int

	// randomValue = randomWithRange(2, 10)
	// fmt.Println("random number:", randomValue)

	// randomValue = randomWithRange(2, 10)
	// fmt.Println("random number:", randomValue)

	// randomValue = randomWithRange(2, 10)
	// fmt.Println("random number:", randomValue)
    type student struct {
    name string
    grade int
}
	var s1 = student{}
	s1.name = "wick"
	s1.grade = 2

	var s2 = student{"ethan", 2}

	var s3 = student{name: "jason"}

	fmt.Println("student 1 :", s1.name)
	fmt.Println("student 2 :", s2.name)
	fmt.Println("student 3 :", s3.name)
}

// func randomWithRange(min, max int) int {
//     var value = randomizer.Int()%(max-min+1) + min
//     return value
// }
