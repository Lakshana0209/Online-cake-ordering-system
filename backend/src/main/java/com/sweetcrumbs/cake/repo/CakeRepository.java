package com.sweetcrumbs.cake.repo;
import com.sweetcrumbs.cake.model.Cake;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface CakeRepository extends JpaRepository<Cake,Long>{
    List<Cake> findByAvailableTrue();
    List<Cake> findByCategoryIgnoreCaseAndAvailableTrue(String category);
}
