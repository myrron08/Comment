"use strict";

var num = 5;
var some = "some123";
console.log("Variable: " + num + ", second var: #{some}");

var arr_1 = [5, 6, 2];
var arr_2 = [5, 9].concat(arr_1);

function some() {
        return "hello";
}

var fun = function fun() {
        return "hello";
};
console.log(fun());