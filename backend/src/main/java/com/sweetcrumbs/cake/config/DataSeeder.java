package com.sweetcrumbs.cake.config;

import com.sweetcrumbs.cake.model.Cake;
import com.sweetcrumbs.cake.repo.CakeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.*;
import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DataSeeder {
    @Bean CommandLineRunner seedCakes(CakeRepository repo){return args->{
        if(repo.count()==0){
            String[][] data={
              {"Velvet Rose Cake","Signature","Soft red velvet layers with cream cheese frosting","1299","https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=900"},
              {"Strawberry Dream","Fruit","Vanilla sponge, fresh strawberries and whipped cream","1099","https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=900"},
              {"Chocolate Truffle","Chocolate","Rich chocolate sponge finished with silky ganache","999","https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900"},
              {"Classic Vanilla","Classic","Light vanilla sponge with smooth buttercream","799","https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=900"},
              {"Blueberry Cheesecake","Cheesecake","Creamy baked cheesecake with blueberry compote","1199","https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900"},
              {"Coffee Walnut","Signature","Coffee cream, toasted walnuts and soft sponge","1149","https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900"}
            };
            for(String[] d:data){Cake c=new Cake();c.setName(d[0]);c.setCategory(d[1]);c.setDescription(d[2]);c.setPrice(new BigDecimal(d[3]));c.setImageUrl(d[4]);repo.save(c);}
        }
    };}
}
