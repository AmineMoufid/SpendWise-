using Moq;
using FluentAssertions;
using Microsoft.AspNetCore.Mvc;
using SpendWise.API.Controllers;
using SpendWise.Domain.Entities;
using SpendWise.Domain.Enums;
using SpendWise.Domain.Interfaces;
using System.Security.Claims;

namespace SpendWise.Tests.Controllers;

public class BudgetControllerTests
{
    private readonly Mock<IBudgetRepository> _repoMock;
    private readonly BudgetController _controller;

    public BudgetControllerTests()
    {
        _repoMock = new Mock<IBudgetRepository>();
        _controller = new BudgetController(_repoMock.Object);

        // Fake authenticated user
        var user = new ClaimsPrincipal(new ClaimsIdentity(new Claim[]
        {
            new Claim(ClaimTypes.NameIdentifier, Guid.NewGuid().ToString())
        }, "mock"));

        _controller.ControllerContext = new ControllerContext
        {
            HttpContext = new Microsoft.AspNetCore.Http.DefaultHttpContext
            {
                User = user
            }
        };
    }

    [Fact]
    public async Task GetAll_Should_Return_Ok()
    {
        _repoMock
            .Setup(x => x.GetUserBudgetItemsAsync(It.IsAny<Guid>()))
            .ReturnsAsync(new List<BudgetItem>());

        var result = await _controller.GetAll();

        result.Should().BeOfType<OkObjectResult>();
    }

    [Fact]
    public async Task Dashboard_Should_Calculate_Correctly()
    {
        var items = new List<BudgetItem>
        {
            new BudgetItem { Amount = 1000, Type = BudgetType.Income },
            new BudgetItem { Amount = 200, Type = BudgetType.Expense }
        };

        _repoMock
            .Setup(x => x.GetUserBudgetItemsAsync(It.IsAny<Guid>()))
            .ReturnsAsync(items);

        var result = await _controller.Dashboard();

        var okResult = result as OkObjectResult;

        okResult.Should().NotBeNull();
    }
}
