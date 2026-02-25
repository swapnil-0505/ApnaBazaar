package com.apnabazaar.project.service;

import jakarta.transaction.Transactional;

import java.util.List;

import com.apnabazaar.project.DTOs.CartDTO;
import com.apnabazaar.project.DTOs.CartItemDTO;

public interface CartService {
    CartDTO addProductToCart(Long productId, Integer quantity);

    List<CartDTO> getAllCarts();

    CartDTO getCart(String emailId, Long cartId);

    @Transactional
    CartDTO updateProductQuantityInCart(Long productId, Integer quantity);

    String deleteProductFromCart(Long cartId, Long productId);

    void updateProductInCarts(Long cartId, Long productId);

    String createOrUpdateCartWithItems(List<CartItemDTO> cartItems);
}
