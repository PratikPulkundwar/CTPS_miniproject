def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
#Each pass "bubbles" the largest unsorted element to its correct position at the end of the array, repeating until no swaps occur (meaning the list is sorted).


def insertion_sort(nums):
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            arr[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
#Start with the second element as the first element is assumed to be sorted.
#Compare the second element with the first if the second is smaller then swap them.
#Move to the third element, compare it with the first two, and put it in its correct position
#Repeat until the entire array is sorted.

def selection_sort(nums):
    n = len(nums)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if nums[j] < nums[min_idx]:
                min_idx = j
        nums[i], nums[min_idx] = nums[min_idx], nums[i]
#Divide the array into a sorted prefix and unsorted suffix.
# On each pass, scan the unsorted part for the minimum, then swap it with the first unsorted element, growing the sorted region by one.

selection_sort(nums)

nums = list(map(int, input("Enter numbers separated by spaces: ").rstrip().split()))
bubble_sort(nums)
insertion_sort(nums)
selection_sort(nums)
print(nums)