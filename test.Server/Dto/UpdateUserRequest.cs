namespace test.Server.Dto
{
    public record UpdateUserRequest(
        string Email,
        string FullName,
        string UserName
    ) { }
}