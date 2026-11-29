package com.sweetcrumbs.cake.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name="cakes")
public class Cake {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String name;
    @Column(nullable=false) private String category;
    @Column(length=1500) private String description;
    @Column(nullable=false, precision=10, scale=2) private BigDecimal price;
    private String imageUrl;
    private boolean available = true;
    public Long getId(){return id;} public String getName(){return name;} public void setName(String v){name=v;}
    public String getCategory(){return category;} public void setCategory(String v){category=v;}
    public String getDescription(){return description;} public void setDescription(String v){description=v;}
    public BigDecimal getPrice(){return price;} public void setPrice(BigDecimal v){price=v;}
    public String getImageUrl(){return imageUrl;} public void setImageUrl(String v){imageUrl=v;}
    public boolean isAvailable(){return available;} public void setAvailable(boolean v){available=v;}
}
