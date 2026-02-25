using apiUsuarios.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;

namespace apiUsuarios.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Usuario> Usuarios { get; set; }
    }
}