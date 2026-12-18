from humanize import naturalsize

def test_decimal_rounding_rollover():
    assert naturalsize(999_999) == "1.0 MB"

def test_binary_rounding_rollover():
    assert naturalsize(1_048_575, binary=True) == "1.0 MiB"

def test_negative_rounding_rollover():
    assert naturalsize(-999_999) == "-1.0 MB"
