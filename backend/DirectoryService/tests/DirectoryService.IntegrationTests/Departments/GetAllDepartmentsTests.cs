using DirectoryService.Contracts.Departments;
using DirectoryService.IntegrationTests.TestData;
using Microsoft.EntityFrameworkCore;
using Shared.Framework.Endpoints;
using System.Net;
using System.Net.Http.Json;

namespace DirectoryService.IntegrationTests.Departments;

public class GetAllDepartmentsTests : DirectoryBaseTests
{
    public GetAllDepartmentsTests(DirectoryTestWebFactory factory) : base(factory) { }

    [Fact]
    public async Task Get_all_departments_With_valid_data_Should_return_page()
    {
        // arrange
        var cancellationToken = TestContext.Current.CancellationToken;
        await ExecuteInDbAsync(db => DbTestData.CreateDepartmentAsync(db, "Администрация", "administration", null, cancellationToken));
        var url = "api/Departments?page=1&pageSize=10&sortBy=Name&sortDir=desc&search=Администрация";

        // act
        var response = await HttpClient.GetAsync(url, cancellationToken);
        var envelope = await response.Content.ReadFromJsonAsync<Envelope<PageResult<DepartmentListItemDto[]>>>(cancellationToken);

        // assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.False(envelope?.IsError);
        Assert.NotNull(envelope?.Result);
        Assert.Single(envelope.Result.Value);
        Assert.Equal(1, envelope.Result.TotalCount);
        var department = envelope.Result.Value.Single();
        Assert.Equal("Администрация", department.Name);
        Assert.Equal("administration", department.Slug);
        Assert.Equal("administration", department.Path);
        Assert.False(department.IsDeleted);
        Assert.NotEqual(default, department.CreatedAt);
        Assert.NotEqual(default, department.UpdatedAt);
        Assert.Null(department.DeletedAt);
    }

    [Fact]
    public async Task Get_all_departments_With_parent_filter_Should_return_only_children_of_parent()
    {
        // arrange
        var cancellationToken = TestContext.Current.CancellationToken;
        var firstParentId = await ExecuteInDbAsync(db => DbTestData.CreateDepartmentAsync(
            db,
            "Первый родитель",
            "first-parent",
            null,
            cancellationToken));
        var secondParentId = await ExecuteInDbAsync(db => DbTestData.CreateDepartmentAsync(
            db,
            "Второй родитель",
            "second-parent",
            null,
            cancellationToken));
        var matchingChildId = await ExecuteInDbAsync(db => DbTestData.CreateDepartmentAsync(
            db,
            "Нужное подразделение",
            "matching-child",
            firstParentId,
            cancellationToken));
        await ExecuteInDbAsync(db => DbTestData.CreateDepartmentAsync(
            db,
            "Подразделение другого родителя",
            "other-child",
            secondParentId,
            cancellationToken));

        var url = $"api/Departments?parentId={firstParentId}&page=1&pageSize=10";

        // act
        var response = await HttpClient.GetAsync(url, cancellationToken);
        var envelope = await response.Content.ReadFromJsonAsync<Envelope<PageResult<DepartmentListItemDto[]>>>(cancellationToken);

        // assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.False(envelope?.IsError);
        Assert.NotNull(envelope?.Result);
        Assert.Equal(1, envelope.Result.TotalCount);
        var department = Assert.Single(envelope.Result.Value);
        Assert.Equal(matchingChildId, department.Id);
        Assert.Equal("Нужное подразделение", department.Name);
    }

    [Fact]
    public async Task Get_all_departments_With_locations_filter_Should_return_departments_at_locations()
    {
        // arrange
        var cancellationToken = TestContext.Current.CancellationToken;
        var matchingLocationId = await ExecuteInDbAsync(db =>
            DbTestData.CreateLocationAsync(db, "Москва", cancellationToken));
        var otherLocationId = await ExecuteInDbAsync(db =>
            DbTestData.CreateLocationAsync(db, "Санкт-Петербург", cancellationToken));
        var matchingDepartmentId = await ExecuteInDbAsync(db =>
            DbTestData.CreateDepartmentAsync(db, "Московский офис", "moscow-office", null, cancellationToken));
        var otherDepartmentId = await ExecuteInDbAsync(db =>
            DbTestData.CreateDepartmentAsync(db, "Петербургский офис", "spb-office", null, cancellationToken));

        await ExecuteInDbAsync(db =>
            DbTestData.CreateDepartmentLocationAsync(db, matchingDepartmentId, matchingLocationId, cancellationToken));
        await ExecuteInDbAsync(db =>
            DbTestData.CreateDepartmentLocationAsync(db, otherDepartmentId, otherLocationId, cancellationToken));

        var url = $"api/Departments?locations={matchingLocationId}&page=1&pageSize=10";

        // act
        var response = await HttpClient.GetAsync(url, cancellationToken);
        var envelope = await response.Content.ReadFromJsonAsync<Envelope<PageResult<DepartmentListItemDto[]>>>(cancellationToken);

        // assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.False(envelope?.IsError);
        Assert.NotNull(envelope?.Result);
        Assert.Equal(1, envelope.Result.TotalCount);
        var department = Assert.Single(envelope.Result.Value);
        Assert.Equal(matchingDepartmentId, department.Id);
    }

    [Fact]
    public async Task Get_all_departments_With_exception_ids_Should_exclude_specified_departments()
    {
        // arrange
        var cancellationToken = TestContext.Current.CancellationToken;
        var excludedDepartmentId = await ExecuteInDbAsync(db =>
            DbTestData.CreateDepartmentAsync(db, "Исключить", "exclude", null, cancellationToken));
        var includedDepartmentId = await ExecuteInDbAsync(db =>
            DbTestData.CreateDepartmentAsync(db, "Включить", "include", null, cancellationToken));

        var url = $"api/Departments?exceptionIds={excludedDepartmentId}&page=1&pageSize=10";

        // act
        var response = await HttpClient.GetAsync(url, cancellationToken);
        var envelope = await response.Content.ReadFromJsonAsync<Envelope<PageResult<DepartmentListItemDto[]>>>(cancellationToken);

        // assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.False(envelope?.IsError);
        Assert.NotNull(envelope?.Result);
        Assert.Equal(1, envelope.Result.TotalCount);
        var department = Assert.Single(envelope.Result.Value);
        Assert.Equal(includedDepartmentId, department.Id);
    }

    [Fact]
    public async Task Get_all_departments_With_deleted_filter_Should_return_deleted_department_with_deleted_fields()
    {
        // arrange
        var cancellationToken = TestContext.Current.CancellationToken;
        var deletedDepartmentId = await ExecuteInDbAsync(db =>
            DbTestData.CreateDepartmentAsync(db, "Удаленное подразделение", "deleted-department", null, cancellationToken));
        await ExecuteInDbAsync(async db =>
        {
            var department = await db.Departments
                .IgnoreQueryFilters()
                .SingleAsync(d => d.Id == deletedDepartmentId, cancellationToken);
            department.SoftDelete();
            await db.SaveChangesAsync(cancellationToken);
        });

        var url = "api/Departments?isDeleted=true&page=1&pageSize=10";

        // act
        var response = await HttpClient.GetAsync(url, cancellationToken);
        var envelope = await response.Content.ReadFromJsonAsync<Envelope<PageResult<DepartmentListItemDto[]>>>(cancellationToken);

        // assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.False(envelope?.IsError);
        Assert.NotNull(envelope?.Result);
        Assert.Equal(1, envelope.Result.TotalCount);
        var department = Assert.Single(envelope.Result.Value);
        Assert.Equal(deletedDepartmentId, department.Id);
        Assert.True(department.IsDeleted);
        Assert.NotNull(department.DeletedAt);
        Assert.NotEqual(default, department.UpdatedAt);
    }

    [Theory]
    [InlineData("Path")]
    [InlineData("IsDeleted")]
    [InlineData("UpdatedAt")]
    [InlineData("DeletedAt")]
    public async Task Get_all_departments_With_new_sort_field_Should_return_page(string sortBy)
    {
        // arrange
        var cancellationToken = TestContext.Current.CancellationToken;
        await ExecuteInDbAsync(db =>
            DbTestData.CreateDepartmentAsync(db, "Подразделение", "department", null, cancellationToken));
        var url = $"api/Departments?page=1&pageSize=10&sortBy={sortBy}&sortDir=asc";

        // act
        var response = await HttpClient.GetAsync(url, cancellationToken);
        var envelope = await response.Content.ReadFromJsonAsync<Envelope<PageResult<DepartmentListItemDto[]>>>(cancellationToken);

        // assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.False(envelope?.IsError);
        Assert.NotNull(envelope?.Result);
        Assert.NotEmpty(envelope.Result.Value);
    }

    [Theory]
    [InlineData("page=0")]
    [InlineData("pageSize=0")]
    [InlineData("pageSize=51")]
    [InlineData("sortDir=invalid")]
    [InlineData("sortBy=Unknown")]
    public async Task Get_all_departments_With_invalid_query_Should_return_validation_error(string query)
    {
        // arrange
        var cancellationToken = TestContext.Current.CancellationToken;
        var url = $"api/Departments?{query}";

        // act
        var response = await HttpClient.GetAsync(url, cancellationToken);
        var envelope = await response.Content.ReadFromJsonAsync<Envelope<PageResult<DepartmentListItemDto[]>>>(cancellationToken);

        // assert
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.True(envelope?.IsError);
        Assert.NotEmpty(envelope!.Errors!);
    }
}
