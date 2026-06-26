package com.euphotic.labs.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.euphotic.labs.entity.Dish;
import com.euphotic.labs.service.DishService;

@RestController
@RequestMapping("/api/dishes")
@CrossOrigin(origins = "*")
public class DishController {

    @Autowired
    private DishService dishService;

    @GetMapping
    public List<Dish> getAllDishes() {
        return dishService.getAllDishes();
    }

    @PutMapping("/{dishId}/toggle")
    public Dish togglePublishStatus(@PathVariable Integer dishId) {
        return dishService.togglePublishStatus(dishId);
    }
}
