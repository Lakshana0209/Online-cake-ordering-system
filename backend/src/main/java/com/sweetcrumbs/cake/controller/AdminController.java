package com.sweetcrumbs.cake.controller;

import com.sweetcrumbs.cake.model.*;
import com.sweetcrumbs.cake.repo.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController @RequestMapping("/api/admin")
public class AdminController {
    private final OrderRepository orders; private final CakeRepository cakes;
    public AdminController(OrderRepository orders,CakeRepository cakes){this.orders=orders;this.cakes=cakes;}
    @GetMapping("/orders") public List<CustomerOrder> allOrders(){return orders.findAll();}
    @PatchMapping("/orders/{id}/status") public ResponseEntity<?> status(@PathVariable Long id,@RequestBody Map<String,String> body){
        return orders.findById(id).map(o->{String s=body.get("status");
            if(!List.of("PLACED","CONFIRMED","BAKING","OUT_FOR_DELIVERY","DELIVERED","CANCELLED").contains(s))
                return ResponseEntity.badRequest().body(Map.of("message","Invalid order status"));
            o.setStatus(s);orders.save(o);return ResponseEntity.ok(Map.of("message","Status updated"));
        }).orElse(ResponseEntity.notFound().build());
    }
    @PostMapping("/cakes") public Cake addCake(@RequestBody Cake cake){return cakes.save(cake);}
    @PutMapping("/cakes/{id}") public ResponseEntity<Cake> updateCake(@PathVariable Long id,@RequestBody Cake updated){
        return cakes.findById(id).map(c->{c.setName(updated.getName());c.setCategory(updated.getCategory());c.setDescription(updated.getDescription());c.setPrice(updated.getPrice());c.setImageUrl(updated.getImageUrl());c.setAvailable(updated.isAvailable());return ResponseEntity.ok(cakes.save(c));}).orElse(ResponseEntity.notFound().build());
    }
}
