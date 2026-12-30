def top_k_frequent(nums, k):
    """
    Finds the k most frequent elements in an array using bucket sort.
    
    Args:
        nums (List[int]): Array of integers
        k (int): Number of most frequent elements to return
        
    Returns:
        List[int]: Array of k most frequent elements
    """
    # Step 1: Count frequency of each number using hash map
    hash_map = {}
    for num in nums:
        hash_map[num] = hash_map.get(num, 0) + 1
    
    # Step 2: Create buckets where index = frequency, value = list of numbers with that frequency
    # Max frequency is len(nums) (all elements are the same)
    buckets = [[] for _ in range(len(nums) + 1)]
    
    # Step 3: Place each number in the bucket corresponding to its frequency
    for num, freq in hash_map.items():
        buckets[freq].append(num)
    
    # Step 4: Collect k most frequent elements from buckets (highest frequency first)
    results = []
    for i in range(len(buckets) - 1, -1, -1):
        if buckets[i]:
            results.extend(buckets[i])
            
            # Once we have k elements, return the result
            if len(results) >= k:
                return results[:k]
    
    return results


# Example usage:
print(top_k_frequent([1, 1, 1, 2, 2, 3], 2))
# Output: [1, 2]

print(top_k_frequent([1], 1))
# Output: [1]

print(top_k_frequent([1, 2, 1, 2, 1, 2, 3, 1, 3, 2], 2))
# Output: [1, 2]
