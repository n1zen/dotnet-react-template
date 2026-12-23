using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using test.Server.Data;
using test.Server.Dto;
using test.Server.Entity;

namespace test.Server.Controllers
{
    [ApiController]
    [Route("api/account")]
    public class AccountController : ControllerBase
    {
        private readonly SignInManager<AppUser> _signInManager;
        private readonly UserManager<AppUser> _userManager;

        public AccountController(SignInManager<AppUser> signInManager, UserManager<AppUser> userManager)
        {
            _signInManager = signInManager;
            _userManager = userManager;
        }        

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterRequest request)
        {
            var newUser = new AppUser
            {
                Email = request.Email,
                UserName = request.UserName,
                FullName = request.FullName
            };

            var result = await _userManager.CreateAsync(newUser, request.Password);
            if (!result.Succeeded) 
                return IdentityProblem(result);

            var roleResult = await _userManager.AddToRoleAsync(newUser, Roles.User);
            if (!roleResult.Succeeded)
                return IdentityProblem(roleResult);
            
            return NoContent();
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginRequest request)
        {
            var user = await _userManager.FindByEmailAsync(request.Email);
            if (user is null)
                return Unauthorized();
            
            var result = await _signInManager.PasswordSignInAsync(
                user, request.Password,
                isPersistent: false, lockoutOnFailure: true
            );

            return result.Succeeded ? NoContent() : Unauthorized();
        }

        [Authorize]
        [HttpPost("me")]
        public async Task<ActionResult<UserResponse>> Me()
        {
            var user = await _userManager.GetUserAsync(User);
            if (user is null)
                return Unauthorized();
            
            var roles = await _userManager.GetRolesAsync(user);

            return new UserResponse(
                user.Id, user.Email!, user.UserName!,
                user.FullName, roles
            );
        }

        [Authorize]
        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            await _signInManager.SignOutAsync();
            return NoContent();        
        }

        private ActionResult IdentityProblem(IdentityResult result)
        {
            foreach(var error in result.Errors)
                ModelState.AddModelError(error.Code, error.Description);
            
            return ValidationProblem(ModelState);
        }
    }
}