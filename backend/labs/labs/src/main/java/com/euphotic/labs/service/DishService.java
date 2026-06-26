package com.euphotic.labs.service;

import java.util.List;

import com.euphotic.labs.entity.Dish;

public interface DishService {

    List<Dish> getAllDishes();

    Dish togglePublishStatus(Integer dishId);

}