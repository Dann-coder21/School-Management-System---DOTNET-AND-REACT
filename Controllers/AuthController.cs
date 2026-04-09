using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Mvc;
using SchoolManagementSystem.Data;
using SchoolManagementSystem.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using System.Text;


namespace SchoolManagementSystem.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly SchoolContext _context;
    private readonly PasswordHasher<AppUser> _passwordHasher = new();
    private readonly IConfiguration _configuration;

    public AuthController(SchoolContext context, IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request)
    {
        var username = request.Username.Trim();

        if (string.IsNullOrWhiteSpace(username) || string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest(new AuthResponse
            {
                Success = false,
                Message = "Username and password are required."
            });
        }

        if (request.Password.Length < 6)
        {
            return BadRequest(new AuthResponse
            {
                Success = false,
                Message = "Password must be at least 6 characters long."
            });
        }

        if (request.Password != request.ConfirmPassword)
        {
            return BadRequest(new AuthResponse
            {
                Success = false,
                Message = "Passwords do not match."
            });
        }

        var normalizedUsername = username.ToUpperInvariant();
        var userExists = await _context.Users.AnyAsync(user => user.NormalizedUsername == normalizedUsername);
        if (userExists)
        {
            return Conflict(new AuthResponse
            {
                Success = false,
                Message = "That username is already in use."
            });
        }

        var user = new AppUser
        {
            Username = username,
            NormalizedUsername = normalizedUsername
        };

        user.PasswordHash = _passwordHasher.HashPassword(user, request.Password);

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

               var token = GenerateJwtToken(user); // Generate the token

        return Ok(new AuthResponse
        {
            Success = true,
            UserId = user.Id,
            Username = user.Username,
            Token = token, 
            Message = "Account created successfully."
        });

    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        var username = request.Username.Trim();

        if (string.IsNullOrWhiteSpace(username) || string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest(new AuthResponse
            {
                Success = false,
                Message = "Username and password are required."
            });
        }

        var normalizedUsername = username.ToUpperInvariant();
        var user = await _context.Users.SingleOrDefaultAsync(existingUser => existingUser.NormalizedUsername == normalizedUsername);

        if (user is null)
        {
            return Unauthorized(new AuthResponse
            {
                Success = false,
                Message = "Invalid username or password."
            });
        }

        var verificationResult = _passwordHasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);
        if (verificationResult == PasswordVerificationResult.Failed)
        {
            return Unauthorized(new AuthResponse
            {
                Success = false,
                Message = "Invalid username or password."
            });
        }

        if (verificationResult == PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.PasswordHash = _passwordHasher.HashPassword(user, request.Password);
            await _context.SaveChangesAsync();
        }

               var token = GenerateJwtToken(user); // Generate the token

        return Ok(new AuthResponse
        {
            Success = true,
            UserId = user.Id,
            Username = user.Username,
            Token = token, // Include it here!
            Message = "Login successful."
        });

    }

    private string GenerateJwtToken(AppUser user)
{
    var jwtSettings = _configuration.GetSection("Jwt");
    var key = Encoding.ASCII.GetBytes(jwtSettings["Key"]!);

    // Claims are "statements" about the user. 
    // This info is encoded inside the token.
    var claims = new[]
    {
        new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
        new Claim(ClaimTypes.Name, user.Username),
        new Claim("username", user.Username) // Extra claim for frontend ease
    };

    var tokenDescriptor = new SecurityTokenDescriptor
    {
        Subject = new ClaimsIdentity(claims),
        Expires = DateTime.UtcNow.AddMinutes(double.Parse(jwtSettings["DurationInMinutes"]!)),
        SigningCredentials = new SigningCredentials(
            new SymmetricSecurityKey(key),
            SecurityAlgorithms.HmacSha256Signature
        ),
        Issuer = jwtSettings["Issuer"],
        Audience = jwtSettings["Audience"]
    };

    var tokenHandler = new JwtSecurityTokenHandler();
    var token = tokenHandler.CreateToken(tokenDescriptor);

    return tokenHandler.WriteToken(token);
}

}
