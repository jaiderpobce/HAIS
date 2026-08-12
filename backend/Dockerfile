FROM maven:3.9.5-eclipse-temurin-17 AS builder
WORKDIR /workspace/backend
COPY pom.xml ./
COPY src ./src
RUN mvn -B package -DskipTests

FROM eclipse-temurin:17-jre-jammy
WORKDIR /app
COPY --from=builder /workspace/backend/target/hotel-backend-0.0.1-SNAPSHOT.jar ./hotel-backend.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/hotel-backend.jar"]
