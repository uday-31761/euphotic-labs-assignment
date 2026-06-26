package com.euphotic.labs.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.euphotic.labs.entity.Dish;

@Repository
public interface DishRepository extends JpaRepository<Dish, Integer> {

}
