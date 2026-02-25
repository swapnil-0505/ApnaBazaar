package com.apnabazaar.project.service;

import com.apnabazaar.project.DTOs.CategoryDTO;
import com.apnabazaar.project.DTOs.CategoryResponse;

public interface CategoryService {
    
	CategoryResponse getAllCategories(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);
    
	CategoryDTO createCategory(CategoryDTO categoryDTO);

    CategoryDTO deleteCategory(Long categoryId);

    CategoryDTO updateCategory(CategoryDTO categoryDTO, Long categoryId);
}
