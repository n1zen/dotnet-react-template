using System.ComponentModel.DataAnnotations;

namespace test.Server.Dto
{
    public record RegisterRequest(
        [Required, EmailAddress] string Email,
        [Required] string Password,
        [Required] string UserName,
        [Required] string FullName
    ){}
}