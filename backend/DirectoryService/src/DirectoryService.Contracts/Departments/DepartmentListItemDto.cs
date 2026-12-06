namespace DirectoryService.Contracts.Departments;

public record DepartmentListItemDto(Guid Id,
                                    string Name,
                                    string Slug,
                                    string Path,
                                    bool IsDeleted,
                                    DateTime CreatedAt,
                                    DateTime UpdatedAt,
                                    DateTime? DeletedAt);