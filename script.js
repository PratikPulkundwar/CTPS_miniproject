/*Sorting Algorithms*/
/*Bubble Sorting Algorithm*/

//I have added comments like "//" to the code so you can understand the algorithm before doing anything.

function bblsort(arr) {
//it checks if a is greater than b, if it is then it swaps the values of a and b. It does this for all the elements in the array until the array is sorted.
    for (var i = 0; i < arr.length; i++) {

        // Last i elements are already in place  
        for (var j = 0; j < (arr.length - i - 1); j++) {

            // Checking if the item at present iteration 
            // is greater than the next iteration
            if (arr[j] > arr[j + 1]) {

                // If the condition is true
                // then swap them
                var temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
            }
        }
    }
    document.getElementById("result_of_bubble").innerHTML = "Bubble Sorted array: " + arr;
}

/*Selection Sorting Algorithm*/
//checks the smallest value then puts the smallest value in the first index of the array, then it checks the next smallest value and puts it in the second index of the array, and so on until the array is sorted.
function slnsort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i;
    
    // Find the index of the smallest element in the unsorted portion
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    
    // Swap the found minimum element with the first unsorted element
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }
  document.getElementById("result_of_selection").innerHTML = "Selection Sorted array: " + arr;
}
/*Insertion Sorting Algorithm*/
//checks the first two values in the array, if the second value is smaller than the first value, it swaps them.
//Then it checks the third value and compares it to the first two values, if it is smaller than either of them, it swaps them.
//It does this for all the elements in the array until the array is sorted.
function isnsort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let current = arr[i];
    let j = i - 1;

    // Move elements of arr[0..i-1], that are greater than current,
    // to one position ahead of their current position
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j];
      j--;
    }

    // Insert the current element into its correct position
    arr[j + 1] = current;
  }
  document.getElementById("result_of_insertion").innerHTML = "Insertion Sorted array: " + arr;
}