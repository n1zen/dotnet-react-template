using System.ComponentModel.DataAnnotations;

namespace test.Server.Dto
{
    public record UserResponse(
        string Id,
        string? Email,
        string UserName,
        string FullName,
        IList<string>? Roles
    ){}
}