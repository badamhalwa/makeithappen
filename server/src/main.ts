import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

// Global Error Handlers for Startup
process.on('unhandledRejection', (reason) => console.error('Unhandled Rejection:', reason));
process.on('uncaughtException', (error) => console.error('Uncaught Exception:', error));

async function bootstrap() {
  try {
    console.log("🚀 Starting NestJS Bootstrap...");
    const app = await NestFactory.create(AppModule);
    console.log("✅ NestFactory created app");

    app.useGlobalPipes(new ValidationPipe());
    app.enableCors();
    console.log("✅ CORS enabled");

    const config = new DocumentBuilder()
      .setTitle('Make It Happen API')
      .setDescription('The Make It Happen API description')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);
    console.log("✅ Swagger setup");

    const port = process.env.PORT || 3001;
    console.log(`⏳ Attempting to listen on port ${port}...`);
    await app.listen(port, '0.0.0.0');
    console.log(`🎉 Server is running on: ${await app.getUrl()}`);
  } catch (error) {
    console.error("❌ CRITICAL BOOTSTRAP ERROR:", error);
    process.exit(1);
  }
}
bootstrap();
