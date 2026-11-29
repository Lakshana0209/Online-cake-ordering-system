package com.sweetcrumbs.cake.controller;

import com.sweetcrumbs.cake.model.*;
import com.sweetcrumbs.cake.repo.*;
import org.springframework.http.*;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.*;

@RestController @RequestMapping("/api/orders")
public class OrderController {
    private final OrderRepository orders; private final CakeRepository cakes; private final UserRepository users;
    public OrderController(OrderRepository orders,CakeRepository cakes,UserRepository users){this.orders=orders;this.cakes=cakes;this.users=users;}
    record ItemRequest(Long cakeId,int quantity){}
    record CreateOrderRequest(List<ItemRequest> items,String deliveryAddress,String phone){}
    @PostMapping public ResponseEntity<?> create(@RequestBody CreateOrderRequest r,Authentication auth){
        if(r.items()==null||r.items().isEmpty()||r.deliveryAddress()==null||r.deliveryAddress().isBlank())
            return ResponseEntity.badRequest().body(Map.of("message","Cart and delivery address are required"));
        User user=users.findByEmail(auth.getName()).orElseThrow();
        CustomerOrder order=new CustomerOrder();order.setUser(user);order.setDeliveryAddress(r.deliveryAddress());order.setPhone(r.phone());
        BigDecimal total=BigDecimal.ZERO;
        for(ItemRequest item:r.items()){
            if(item.quantity()<1||item.quantity()>50) return ResponseEntity.badRequest().body(Map.of("message","Invalid quantity"));
            Cake cake=cakes.findById(item.cakeId()).orElseThrow();
            if(!cake.isAvailable()) return ResponseEntity.badRequest().body(Map.of("message","Cake unavailable: "+cake.getName()));
            OrderItem oi=new OrderItem();oi.setOrder(order);oi.setCake(cake);oi.setQuantity(item.quantity());oi.setUnitPrice(cake.getPrice());
            order.getItems().add(oi);total=total.add(cake.getPrice().multiply(BigDecimal.valueOf(item.quantity())));
        }
        order.setTotal(total);orders.save(order);return ResponseEntity.ok(Map.of("id",order.getId(),"total",order.getTotal(),"status",order.getStatus()));
    }
    @GetMapping("/my") public List<Map<String,Object>> mine(Authentication auth){
        User user=users.findByEmail(auth.getName()).orElseThrow();
        return orders.findByUserIdOrderByCreatedAtDesc(user.getId()).stream().map(o->Map.<String,Object>of(
          "id",o.getId(),"total",o.getTotal(),"status",o.getStatus(),"deliveryAddress",o.getDeliveryAddress(),
          "createdAt",o.getCreatedAt(),"items",o.getItems().stream().map(i->Map.of("cakeName",i.getCake().getName(),"quantity",i.getQuantity(),"unitPrice",i.getUnitPrice())).toList()
        )).toList();
    }
}
