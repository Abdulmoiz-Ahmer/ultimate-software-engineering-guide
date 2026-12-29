def two_sum(nums, target):
    """
    Finds two indices in the array whose values sum to the target.
    
    Args:
        nums (List[int]): Array of integers
        target (int): Target sum to find
        
    Returns:
        List[int]: Indices of the two numbers that add up to target
    """
    # Create a hash map to store value -> index mappings
    hash_map = {}
    
    # First pass: populate the hash map with all numbers and their indices
    for i, num in enumerate(nums):
        hash_map[num] = i
    
    # Second pass: check if complement exists in hash map
    for i, num in enumerate(nums):
        difference = target - num
        
        # Check if complement exists and it's not the same element
        if difference in hash_map and hash_map[difference] != i:
            return [i, hash_map[difference]]
    
    # This line should never be reached given the problem constraints
    raise ValueError("No two sum solution")
