package com.sweetcrumbs.cake.security;

import com.sweetcrumbs.cake.repo.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.*;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
import java.util.List;

@Component
public class JwtFilter extends OncePerRequestFilter {
    private final JwtService jwt; private final UserRepository users;
    public JwtFilter(JwtService jwt, UserRepository users){this.jwt=jwt;this.users=users;}
    @Override protected void doFilterInternal(HttpServletRequest req,HttpServletResponse res,FilterChain chain)throws ServletException,IOException{
        String header=req.getHeader("Authorization");
        if(header!=null && header.startsWith("Bearer ")){
            try{
                String token=header.substring(7), email=jwt.subject(token);
                users.findByEmail(email).ifPresent(u->{
                    var auth=new UsernamePasswordAuthenticationToken(u.getEmail(),null,
                        List.of(new SimpleGrantedAuthority("ROLE_"+u.getRole())));
                    SecurityContextHolder.getContext().setAuthentication(auth);
                });
            }catch(Exception ignored){SecurityContextHolder.clearContext();}
        }
        chain.doFilter(req,res);
    }
}
