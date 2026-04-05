namespace Backend.Models;

public class Tag
{
    public int TagId { get; set; }
    public string TagName { get; set; } = string.Empty;
    public string TagImage { get; set; } = string.Empty;

    // Not present in source JSON — all tags in the data file are considered active.
    public bool IsActive { get; set; } = true;
}
