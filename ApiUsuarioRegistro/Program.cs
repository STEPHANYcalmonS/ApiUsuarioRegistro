using apiUsuarios.Data;
using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;

namespace apiUsuarios
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // --- SERVIÇOS (Configurações antes do Build) ---

            // 1. Configuração do CORS (Libera o acesso para o seu HTML)
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowAll", policy =>
                {
                    policy.AllowAnyOrigin()
                          .AllowAnyMethod()
                          .AllowAnyHeader();
                });
            });

            builder.Services.AddControllers();
            builder.Services.AddOpenApi(); // Necessário para o Scalar

            // 2. Configuração do Banco de Dados
            builder.Services.AddDbContext<AppDbContext>(options =>
                options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

            var app = builder.Build();

            // --- PIPELINE (Configurações depois do Build) ---

            // 3. Interface de Testes (Scalar) - Acesse /scalar/v1
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
                app.MapScalarApiReference();
            }

            // 4. ATENÇÃO: O CORS deve vir ANTES do Redirection e Controllers
            app.UseCors("AllowAll");

            app.UseHttpsRedirection();
            app.UseAuthorization();

            app.MapControllers();

            app.Run();
        }
    }
}