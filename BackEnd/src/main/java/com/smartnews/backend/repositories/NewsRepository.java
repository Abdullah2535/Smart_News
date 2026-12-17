package com.smartnews.backend.repositories;

import com.smartnews.backend.dtos.NewsForAiDto;
import com.smartnews.backend.dtos.UserNews;
import com.smartnews.backend.entities.News;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Set;

public interface NewsRepository extends JpaRepository<News, Integer>,CustomNewsUpdateRepository {
    @Query(value = "SELECT n.id,n.headline FROM news n where n.sentiment_id IS NULL",nativeQuery = true)
    List<NewsForAiDto> findBySentimentIsNull( );

@Query(
        value = "SELECT n.headline,n.article_url,n.source,n.thumbnail,DATE_FORMAT(n.published_at, '%Y-%m-%dT%H:%i:%sZ') as event_time,sentiment_id " +
                "FROM news n WHERE category_id IN :categoryIds AND sentiment_id IN :sentimentIds order by n.published_at desc ",
        nativeQuery = true
)
List<UserNews> findBySentimentAndCategory(@Param("categoryIds") Set<Integer> categoryIds,
                                          @Param("sentimentIds") Set<Integer> sentimentIds);

    @Query(value = "SELECT id FROM news WHERE news.headline LIKE CONCAT('%', :keyword, '%')", nativeQuery = true)
    List<Integer> findByHeadlineContainingIgnoreCase(@Param("keyword")String keyword);

    List<News> findAllByIdIn( List<Integer> articleIds);

    List<News> findByIdIn(List<Integer> articleIds);

    @Query(value = "SELECT id, embedding_array AS embeddingArray FROM news WHERE embedding_array IS NOT NULL", nativeQuery = true)
    List<VectorOnlyProjection> findAllVectorsOnly();

    @Query(value = "SELECT id FROM news", nativeQuery = true)
    List <Integer> getIds();
}