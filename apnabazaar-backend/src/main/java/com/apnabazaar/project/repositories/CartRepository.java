package com.apnabazaar.project.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.apnabazaar.project.entities.Cart;

import java.util.List;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {
    @Query("SELECT c FROM Cart c WHERE c.user.email = :email")
    Cart findCartByEmail(@Param("email") String email);

   // @Query("SELECT c FROM CART c WHERE c.user.email = :emailId AND c.id = :cartId")
    Cart findByUserEmailAndCartId(@Param("emailId") String emailId,@Param("cartId") Long cartId);

    @Query("SELECT c FROM Cart c JOIN FETCH c.cartItems ci JOIN FETCH ci.product p WHERE p.id = :productId")
    List<Cart> findCartsByProductId(@Param("productId") Long productId);
}
