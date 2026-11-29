package com.sweetcrumbs.cake.controller;

import com.sweetcrumbs.cake.model.Cake;
import com.sweetcrumbs.cake.repo.CakeRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController @RequestMapping("/api")
public class CakeController {
    private final CakeRepository cakes;
    public CakeController(CakeRepository cakes){this.cakes=cakes;}
    @GetMapping("/cakes") public List<Cake> all(@RequestParam(required=false) String category){
        return category==null||category.isBlank()?cakes.findByAvailableTrue():cakes.findByCategoryIgnoreCaseAndAvailableTrue(category);
    }
    @GetMapping("/cakes/{id}") public ResponseEntity<Cake> one(@PathVariable Long id){return cakes.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());}
    @GetMapping("/categories") public List<String> categories(){return cakes.findByAvailableTrue().stream().map(Cake::getCategory).distinct().sorted().toList();}
}
