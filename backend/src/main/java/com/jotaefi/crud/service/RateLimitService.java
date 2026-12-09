package com.jotaefi.crud.service;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.Refill;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RateLimitService {

    private final Map<String, Bucket> buckets = new ConcurrentHashMap<>();

    private Bucket createBucket() {
        var refill = Refill.intervally(3, Duration.ofMinutes(1));

        Bandwidth limit = Bandwidth.classic(3, refill);

        return Bucket.builder()
                .addLimit(limit)
                .build();
    }

    public  boolean allowRequest(String ip) {
        Bucket bucket = buckets.computeIfAbsent(ip, key -> createBucket());

        return bucket.tryConsume(1);
    }
}
