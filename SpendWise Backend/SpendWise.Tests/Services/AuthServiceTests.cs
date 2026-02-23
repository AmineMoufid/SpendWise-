using Moq;
using FluentAssertions;
using SpendWise.Application.DTOs;
using SpendWise.Application.Services;
using SpendWise.Domain.Entities;
using SpendWise.Domain.Interfaces;
using SpendWise.Infrastructure.Security;

namespace SpendWise.Tests.Services;

public class AuthServiceTests
{
	private readonly Mock<IUserRepository> _userRepositoryMock;
	private readonly Mock<IJwtService> _jwtServiceMock;
	private readonly AuthService _authService;

	public AuthServiceTests()
	{
		_userRepositoryMock = new Mock<IUserRepository>();
		_jwtServiceMock = new Mock<IJwtService>();

		_jwtServiceMock
			.Setup(x => x.GenerateToken(It.IsAny<User>()))
			.Returns("fake-jwt-token");

		_authService = new AuthService(
			_userRepositoryMock.Object,
			_jwtServiceMock.Object
		);
	}

	// ===============================
	// REGISTER TESTS
	// ===============================

	[Fact]
	public async Task Register_Should_Return_Token_When_Email_Not_Registered()
	{
		var dto = new UserRegisterDto("test@mail.com", "123456");

		_userRepositoryMock
			.Setup(x => x.GetByEmailAsync(dto.Email))
			.ReturnsAsync((User?)null);

		var result = await _authService.RegisterAsync(dto);

		result.Should().Be("fake-jwt-token");

		_userRepositoryMock.Verify(x => x.AddAsync(It.IsAny<User>()), Times.Once);
	}

	[Fact]
	public async Task Register_Should_Throw_When_Email_Already_Exists()
	{
		var dto = new UserRegisterDto("test@mail.com", "123456");

		_userRepositoryMock
			.Setup(x => x.GetByEmailAsync(dto.Email))
			.ReturnsAsync(new User());

		Func<Task> act = async () => await _authService.RegisterAsync(dto);

		await act.Should().ThrowAsync<InvalidOperationException>()
			.WithMessage("Email is already registered");
	}

	[Fact]
	public async Task Register_Should_Hash_Password()
	{
		var dto = new UserRegisterDto("test@mail.com", "123456");

		_userRepositoryMock
			.Setup(x => x.GetByEmailAsync(dto.Email))
			.ReturnsAsync((User?)null);

		User? savedUser = null;

		_userRepositoryMock
			.Setup(x => x.AddAsync(It.IsAny<User>()))
			.Callback<User>(u => savedUser = u)
			.Returns(Task.CompletedTask);

		await _authService.RegisterAsync(dto);

		savedUser.Should().NotBeNull();
		savedUser!.PasswordHash.Should().NotBe(dto.Password);
		BCrypt.Net.BCrypt.Verify(dto.Password, savedUser.PasswordHash)
			.Should().BeTrue();
	}

	// ===============================
	// LOGIN TESTS
	// ===============================

	[Fact]
	public async Task Login_Should_Return_Token_When_Credentials_Are_Valid()
	{
		var password = "123456";
		var hashedPassword = BCrypt.Net.BCrypt.HashPassword(password);

		var dto = new UserLoginDto("test@mail.com", password);

		_userRepositoryMock
			.Setup(x => x.GetByEmailAsync(dto.Email))
			.ReturnsAsync(new User
			{
				Email = dto.Email,
				PasswordHash = hashedPassword
			});

		var result = await _authService.LoginAsync(dto);

		result.Should().Be("fake-jwt-token");
	}

	[Fact]
	public async Task Login_Should_Throw_When_User_Not_Found()
	{
		var dto = new UserLoginDto("test@mail.com", "123");

		_userRepositoryMock
			.Setup(x => x.GetByEmailAsync(dto.Email))
			.ReturnsAsync((User?)null);

		Func<Task> act = async () => await _authService.LoginAsync(dto);

		await act.Should().ThrowAsync<UnauthorizedAccessException>()
			.WithMessage("Invalid credentials");
	}

	[Fact]
	public async Task Login_Should_Throw_When_Password_Is_Wrong()
	{
		var hashedPassword = BCrypt.Net.BCrypt.HashPassword("correct-password");

		var dto = new UserLoginDto("test@mail.com", "wrong-password");

		_userRepositoryMock
			.Setup(x => x.GetByEmailAsync(dto.Email))
			.ReturnsAsync(new User
			{
				Email = dto.Email,
				PasswordHash = hashedPassword
			});

		Func<Task> act = async () => await _authService.LoginAsync(dto);

		await act.Should().ThrowAsync<UnauthorizedAccessException>()
			.WithMessage("Invalid credentials");
	}
}
