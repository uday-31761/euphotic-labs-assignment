package com.euphotic.labs.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.euphotic.labs.entity.Dish;
import com.euphotic.labs.repository.DishRepository;

@Service
public class DishServiceImpl implements DishService {

    @Autowired
    private DishRepository dishRepository;

    @Override
    public List<Dish> getAllDishes() {
        return dishRepository.findAll();
    }

    @Override
    public Dish togglePublishStatus(Integer dishId) {

        Dish dish = dishRepository.findById(dishId)
                .orElseThrow(() -> new RuntimeException("Dish Not Found"));

        dish.setIsPublished(!dish.getIsPublished());

        return dishRepository.save(dish);
    }

}
