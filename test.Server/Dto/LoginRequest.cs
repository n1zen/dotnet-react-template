using System.ComponentModel.DataAnnotations;

namespace test.Server.Dto
{
    public record LoginRequest(
        [Required] string Email,
        [Required] string Password
    ){}
}