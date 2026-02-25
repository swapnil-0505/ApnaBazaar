package com.apnabazaar.project.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.apnabazaar.project.entities.Address;

@Repository
public interface AddressRepository extends JpaRepository<Address, Long> {
}
