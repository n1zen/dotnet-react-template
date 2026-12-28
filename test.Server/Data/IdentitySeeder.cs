using Microsoft.AspNetCore.Identity;
using test.Server.Entity;

namespace test.Server.Data
{
    public static class IdentitySeeder
    {
        public static async Task SeedAsync(IServiceProvider services)
        {
            var roleManager = services.GetRequiredService<RoleManager<IdentityRole>>();
            var userManager = services.GetRequiredService<UserManager<AppUser>>();
            var config = services.GetRequiredService<IConfiguration>();

            foreach (var role in Roles.Defaults)
            {
                if (!await roleManager.RoleExistsAsync(role)) 
                    Check(await roleManager.CreateAsync(new IdentityRole(role)));
            }

            var email = config["Seed:AdminEmail"];
            var password = config["Seed:AdminPassword"];
            if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password)) 
                return;

            var admin = await userManager.FindByEmailAsync(email);
            if (admin is null)
            {
                admin = new AppUser { UserName = "admin", Email = email, FullName = "Administrator" };
                Check(await userManager.CreateAsync(admin, password));
            }

            if (!await userManager.IsInRoleAsync(admin, Roles.Admin))
                Check(await userManager.AddToRoleAsync(admin, Roles.Admin));
        }

        private static void Check(IdentityResult result)
        {
            if (!result.Succeeded) 
                throw new InvalidOperationException(
                    string.Join("; ", result.Errors.Select(e => e.Description)));
        }
    }
}