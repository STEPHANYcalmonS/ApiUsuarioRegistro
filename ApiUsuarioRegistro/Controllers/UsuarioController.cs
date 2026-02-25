using apiUsuarios.Data;
using apiUsuarios.Models;
using apiUsuarios.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace apiUsuarios.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class UsuarioController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsuarioController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("getAll")]
        public async Task<IActionResult> GetAllAsync()
        {
            var userList = await _context.Usuarios.ToListAsync();
            return Ok(userList);
        }

        [HttpPost("create")]
        public async Task<IActionResult> CreateUserAsync([FromBody] CreateUserDTO dados)
        {
            if (!ModelState.IsValid) return BadRequest("Dados inválidos");

            var novoUsuario = new Usuario
            {
                Nome = dados.Nome,
                Email = dados.Email,
                Senha = CryptoService.EncryptPassword(dados.Senha),
                CPF = dados.CPF,
                Endereco = dados.Endereco
            };

            _context.Usuarios.Add(novoUsuario);
            await _context.SaveChangesAsync();
            return Ok("Usuário criado com sucesso");
        }

        [HttpPost("login")]
        public async Task<IActionResult> LoginAsync([FromBody] LoginDTO dados)
        {
            var usuario = await _context.Usuarios
                .FirstOrDefaultAsync(u => u.Email == dados.Email);

            if (usuario == null || !CryptoService.VerifyPassword(dados.Senha, usuario.Senha))
            {
                return Unauthorized("Credenciais incorretas");
            }

            return Ok(new { message = "Login realizado", user = usuario.Nome });
        }
    }
}