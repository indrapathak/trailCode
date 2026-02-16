const unsortedArray = [4,3,5,2,10,11,2,7,9];

const sortedArrayBySortFun = unsortedArray.sort((a,b)=>a-b);
console.log('sorted array is',sortedArrayBySortFun);


// Manual sort function Bubble sort 
function sortManually(){
    let len = unsortedArray.length;

    for(let i=0;i<len-1;i++){
        for(let j=i+1;j<len;j++){
            if(unsortedArray[i]<unsortedArray[j]){
                continue;
            }else{
                let temp = unsortedArray[i];
                unsortedArray[i] =unsortedArray[j];
                unsortedArray[j]=temp;
            }
        }
    }

    return unsortedArray;
}

console.log("By calling manual sort function",sortManually(unsortedArray));

// finding word equal to ,greater then r finding index
console.log('element found in array ',unsortedArray.find(a=>a>7));
console.log('element found in array ',unsortedArray.findIndex(a=>a==7));

console.log('max element is',Math.max(...unsortedArray));
console.log('max element is',Math.min(...unsortedArray));



let arrayOfArray = [[2,10,4],[1,5,11],[14,1,16],[13,3,21],[1,3,16]];

// sorting multidimensional array by first and then second element

arrayOfArray.sort((a,b)=>{
    if(a[0]!==b[0]){
        return a[0]-b[0];
    }else{
        return a[1]-b[1];
    }
})

console.log(arrayOfArray)

// Sorting the array of object

const users = [
  { name: "Amit", age: 30 },
  { name: "Rahul", age: 25 },
  { name: "Neha", age: 35 }
];

users.sort((a,b)=>a.age-b.age);
console.log(users);





////  String 

let string = "Hello my name is indra kumar pathak";

// Reversing a string 
console.log('reversed string is ',string.split(" ").reverse().join(" "));

// Reversing each word in string 

let stringWithReversedWOrds = string.split(" ").map((word)=>{ return word.split("").reverse().join("")}).join(" ")


// Implementing binary search
let binarySearchArray = [1,2,5,8,9,10,11,13,15]

function searchElement(arr,start,end, elementToBeSearched){

    let len = arr.length;
    let mid = Math.floor((start+end)/2);
    
    if(start>end){
        return "ELement not present"
    }

    if(arr[mid]==elementToBeSearched){
        return mid;
    }else if(elementToBeSearched< arr[mid]){
       return searchElement(arr,start,mid-1,elementToBeSearched);
    }
    else{
      return  searchElement(arr,mid+1,end,elementToBeSearched);
    }

}

console.log("element found" ,searchElement(binarySearchArray,0,8,1));


// Program to flaten an array like [1, [2, [3, 4]], 5]
let arr1 = [1, [2, [3, 4]], 5];
function flatenArray(nestedArray){
    let result = [];
     console.log(nestedArray)
    for(let ele of nestedArray){
        if(!Array.isArray(ele)){
            result.push(ele);
        }else{
           result = result.concat(flatenArray(ele));
        }
    }

    return result;
}

console.log('flatened array is',flatenArray(arr1));

//fibonachi series
function fibonachi(n){
    let firstElement = 0;
    let secondElement = 1;
    console.log(firstElement);
    console.log(secondElement);

    for(let i=2;i<n;i++){
        let c = firstElement+secondElement;
        console.log(c)
        firstElement = secondElement;
        secondElement = c;
    }
}

fibonachi(6);

// sample method of writing test 

importJsonsFromDirectories.

describe('',()=>{

    let a = 10,b=20;

    const result = await add(a,b);

    expect (result).toBe(30);

})

// Remove duplicates from an array 
function removeDuplicate(){
    
    for (let i=0;i<arr.length;i++){
        for (let j=i+1;j<arr.length;j++){
            if(arr[i]==arr[j]){
                arr.splice(j, 1);
               j--; // Adjust index after removal
            }
        }

    }

    return arr;
}

// Rotat array function 

function moveElementRIghtBYK(arrVal,k){
// removing from last inserting at end
    for (let i =0;i< k ;i++){
        let temp = arrVal.pop();
        arrVal.unshift(temp)
    }
    return arrVal;
}

function rotateArrayRightToleft(arrVal,k){
// removing from start and inserting at end
    for (let i =0;i< k ;i++){
        let temp = arrVal.shift();
        arrVal.push(temp);
    }
    return arrVal;
}

// Intersection of two array 

let arr1 = [1,2,3,3,4,5];
let arr2 = [3,5,6,1,8,9,5];

console.log(new Set(arr1));


function intersection(){
    let set1 = new Set(arr1);
    let set2 = new Set(arr2);
    let temp =[];

    for (let ele of set1){
        if(set2.has(ele)){
          temp.push(ele);
        }
    }

    return temp;
}


// Merging two sorted array 
// logic is maintaining index of element matched and pushed and then incrementing element index which is pushed

function merginTwoSOrtedArray() {
    let len1 = arr1.length;
    let len2 = arr2.length;
    let maxLen = len1+len2;
    if (!len1) {
        return arr2;
    }
    if (!len2) {
        return arr1;
    }
    let resultArray = [];
    let index1 = 0;
    let index2 = 0;
    for (let i = 0; i < maxLen; i++) {
        if (arr1[index1] < arr2[index2]) {
            resultArray.push(arr1[index1]);
            index1++;
        }
        else {
            resultArray.push(arr2[index2]);
            index2++;
        }
    }
    return resultArray;
}


//  Balancing the parenthesis in a string 

let bracketsMap = {
    "(" : ")",
    "[" : "]",
    "{" : "}"
  }

function merginTwoSOrtedArray() {
    let len = bracketString.length;
    let matchArray = [];
    for(let i=0;i<len;i++){
        if(bracketString[i]=="(" || bracketString[i]=="[" || bracketString[i] =="{"){
            matchArray.push(bracketsMap[bracketString[i]]);
    console.log('match array is',matchArray)

        }else{
            if(bracketString[i]!==matchArray.pop()){
                return false;
            }
        }
    }

    return true;
    
}


// Choclate and wrapper puzzel
function numberOfChoclets(n,k){
    
    let totalWrappers = n ;
    let totalChoclates = n;

    while (totalWrappers>=k){
        let freeChoclates = Math.floor(totalWrappers/k);
        totalChoclates += freeChoclates;
        totalWrappers = freeChoclates + totalWrappers%k;
    }

    return totalChoclates;

}


// Function to count occurence of characters
function countOccurence(array){
    let map = {};

    for (let i =0;i<array.length;i++){
        map[array[i]] = map[array[i]]?(map[array[i]]+1):1
    }
    return map;
}

// function to find the second largest element is

function secondLargestElement(){

    let fistLargest = 0;
    let secondLargest = 1;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>fistLargest){
            secondLargest= fistLargest;
            fistLargest= arr[i];
           
        }else if(arr[i]>secondLargest && arr[i]!==fistLargest){
            secondLargest= arr[i];
        }
    }
    return secondLargest;
}

// Quick sort - logic take last element as pivot and place all element less then it to left of it and 
// all element grater to the right of it
function swap(arr,i,j){
    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;

    return temp;
}

function partition(arr,low,high){

    let pivot = arr[high];
    let i = low-1;
    
    for(let j = low;j<high;j++){
        if(arr[j]<pivot){
            i++;
            swap(arr,i,j)
        }
    }
    swap(arr,i+1,high);
    return i+1;
}
 
function quicSort(array,low,high){

    if(low<high){
    let pivot = partition(array,low,high);

    quicSort(array,low,pivot-1);
    quicSort(array,pivot+1,high);
    }
}

