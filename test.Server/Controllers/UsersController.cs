using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using test.Server.Data;
using test.Server.Dto;
using test.Server.Entity;

namespace test.Server.Controllers
{
    [Authorize]
    [Route("api/users")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly SignInManager<AppUser> _signInManager;
        private readonly UserManager<AppUser> _userManager;

        public UsersController(
            SignInManager<AppUser> signInManager,
            UserManager<AppUser> userManager
        )
        {
            _signInManager = signInManager;
            _userManager = userManager;
        }

        private bool IsOwnerOrAdmin(string id) =>
            User.IsInRole(Roles.Admin) || _userManager.GetUserId(User) == id;

        [HttpGet]
        public async Task<ActionResult<List<UserResponse>>> GetAll()
        {
            var users = await _userManager.Users
                            .OrderBy(u => u.UserName)
                            .ToListAsync(); 
            
            var response = new List<UserResponse>();

            foreach (var user in users)
            {
                var canSeeDetails = IsOwnerOrAdmin(user.Id);
                var roles = canSeeDetails
                    ? await _userManager.GetRolesAsync(user)
                    : null;
                
                response.Add(new UserResponse(
                    user.Id,
                    canSeeDetails ? user.Email : null,
                    user.UserName!,
                    user.FullName,
                    roles
                ));
            }

            return response;
       } 

       [HttpPut("{id}")]
       public async Task<IActionResult> Update(string id, UpdateUserRequest request)
        {
            if (!IsOwnerOrAdmin(id))
                return Forbid();
            
            var user = await _userManager.FindByIdAsync(id);
            if (user is null)
                return NotFound();

            user.Email = request.Email;
            user.UserName = request.UserName;
            user.FullName = request.FullName;

            var result = await _userManager.UpdateAsync(user);
            if (!result.Succeeded)
            {
                foreach (var error in result.Errors) 
                    ModelState.AddModelError(error.Code, error.Description);
                
                return ValidationProblem(ModelState);
            }

            if (_userManager.GetUserId(User) == user.Id)
                await _signInManager.RefreshSignInAsync(user);

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            if (!IsOwnerOrAdmin(id))
                return Forbid();
        
            var user = await _userManager.FindByIdAsync(id);
            if (user is null)
                return NotFound();

            if (await _userManager.IsInRoleAsync(user, Roles.Admin))
            {
                var admins = await _userManager.GetUsersInRoleAsync(Roles.Admin);
                if (admins.Count == 1)
                    return Conflict("You can't delete the last admin.");
            }

            var result = await _userManager.DeleteAsync(user);
            if (!result.Succeeded)
            {
                foreach (var error in result.Errors)
                    ModelState.AddModelError(error.Code, error.Description);
                
                return ValidationProblem(ModelState);
            }

            if (_userManager.GetUserId(User) == user.Id)
                await _signInManager.SignOutAsync();

            return NoContent();
        }
    }
}
