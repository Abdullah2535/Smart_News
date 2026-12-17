# ==========================================
# Stage 1: Build the Spring Boot JAR
# ==========================================
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

# Copy pom.xml first to leverage Docker layer caching for dependencies
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Copy source code and package the application
COPY pom.xml .
COPY src ./src

# Persist /root/.m2 across builds so Maven never re-downloads existing JARs
RUN --mount=type=cache,target=/root/.m2 mvn clean package -DskipTests -B
# ==========================================
# Stage 2: Lightweight Production Runtime
# ==========================================
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Create a non-root user for container security
RUN addgroup -S spring && adduser -S spring -G spring
USER spring:spring

# Copy only the compiled fat JAR from the build stage
COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080

# Use exec form so Java receives OS termination signals (SIGTERM) directly
ENTRYPOINT ["java", "-jar", "app.jar"]