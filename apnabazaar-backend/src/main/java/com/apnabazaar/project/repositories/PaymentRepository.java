package com.apnabazaar.project.repositories;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.apnabazaar.project.entities.Payment;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long>{

}