# 1️⃣ Build stage
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copy csproj and restore
COPY ["SpendWise.API/SpendWise.API.csproj", "SpendWise.API/"]
COPY ["SpendWise.Application/SpendWise.Application.csproj", "SpendWise.Application/"]
COPY ["SpendWise.Domain/SpendWise.Domain.csproj", "SpendWise.Domain/"]
COPY ["SpendWise.Infrastructure/SpendWise.Infrastructure.csproj", "SpendWise.Infrastructure/"]
RUN dotnet restore "SpendWise.API/SpendWise.API.csproj"

# Copy everything else
COPY . .
WORKDIR "/src/SpendWise.API"
RUN dotnet build "SpendWise.API.csproj" -c Release -o /app/build
RUN dotnet publish "SpendWise.API.csproj" -c Release -o /app/publish /p:UseAppHost=false

# 2️⃣ Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 80
ENTRYPOINT ["dotnet", "SpendWise.API.dll"]
