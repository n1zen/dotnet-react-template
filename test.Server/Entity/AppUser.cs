using Microsoft.AspNetCore.Identity;

namespace test.Server.Entity
{
    public class AppUser : IdentityUser
    {
        public string FullName { get; set; } = string.Empty;
    }
}
